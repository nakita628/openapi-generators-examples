import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'monitor?': 'string',
        'monitor[]?': 'string[]',
        'alertService?': 'string',
        'alertService[]?': 'string[]',
        'alertLogStatusCode?': 'string',
        'alertLogStatusCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(AlertLogGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogStatusCode: t.procedure
    .input(type({ 'page?': 'number.integer', 'properties[]?': 'string[]' }))
    .output(type(AlertLogStatusCodeGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogStatusCodeId: t.procedure
    .input(type({ id: 'string' }))
    .output(AlertLogStatusCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertLogId: t.procedure
    .input(type({ id: 'string' }))
    .output(AlertLogGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertService: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(AlertServiceGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAlertService: t.procedure
    .input(AlertServicePostSchema)
    .output(AlertServiceGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertServiceTransportCode: t.procedure
    .input(type({ 'page?': 'number.integer', 'properties[]?': 'string[]' }))
    .output(type(AlertServiceTransportCodeGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertServiceTransportCodeId: t.procedure
    .input(type({ id: 'string' }))
    .output(AlertServiceTransportCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlertServiceId: t.procedure
    .input(type({ id: 'string' }))
    .output(AlertServiceGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAlertServiceId: t.procedure
    .input(
      type({
        id: 'string',
        alertServiceName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the alert service. Max 255 characters.'),
        'alertServiceNotes?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          ),
        )
          .or('null')
          .describe(
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
          ),
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        'mediaObjects?': type('string[]').describe(
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
        ),
        recipientEmailAddress: type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The email address where alerts will be sent.'),
        recipientPhoneNumber: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
          ),
        'transportAlerta?': 'string | null',
        'transportAllMySms?': 'string | null',
        'transportAmazonSns?': 'string | null',
        'transportBandwidth?': 'string | null',
        'transportChatwork?': 'string | null',
        'transportClickSend?': 'string | null',
        'transportClickatell?': 'string | null',
        'transportContactEveryone?': 'string | null',
        'transportDiscord?': 'string | null',
        'transportEmail?': 'string | null',
        'transportEngagespot?': 'string | null',
        'transportEsendex?': 'string | null',
        'transportExpo?': 'string | null',
        'transportFirebase?': 'string | null',
        'transportFortySixElks?': 'string | null',
        'transportFreeMobile?': 'string | null',
        'transportFreshdesk?': 'string | null',
        'transportGatewayApi?': 'string | null',
        'transportGitter?': 'string | null',
        'transportGoogleChat?': 'string | null',
        'transportGotify?': 'string | null',
        'transportHelpScout?': 'string | null',
        'transportInfobip?': 'string | null',
        'transportIqsms?': 'string | null',
        'transportKazInfoTeh?': 'string | null',
        'transportLightSms?': 'string | null',
        'transportLineNotify?': 'string | null',
        'transportLinkedIn?': 'string | null',
        'transportMailjet?': 'string | null',
        'transportMastodon?': 'string | null',
        'transportMattermost?': 'string | null',
        'transportMercure?': 'string | null',
        'transportMessageBird?': 'string | null',
        'transportMessageMedia?': 'string | null',
        'transportMicrosoftTeams?': 'string | null',
        'transportMobyt?': 'string | null',
        'transportOctopush?': 'string | null',
        'transportOneSignal?': 'string | null',
        'transportOpsgenie?': 'string | null',
        'transportOrangeSms?': 'string | null',
        'transportOvhCloud?': 'string | null',
        'transportPagerDuty?': 'string | null',
        'transportPagerTree?': 'string | null',
        'transportPlivo?': 'string | null',
        'transportPushbullet?': 'string | null',
        'transportPushover?': 'string | null',
        'transportPushy?': 'string | null',
        'transportRingCentral?': 'string | null',
        'transportRocketChat?': 'string | null',
        'transportSendberry?': 'string | null',
        'transportSendinblue?': 'string | null',
        'transportSimpleTextin?': 'string | null',
        'transportSinch?': 'string | null',
        'transportSlack?': 'string | null',
        'transportSms77?': 'string | null',
        'transportSmsBiuras?': 'string | null',
        'transportSmsFactor?': 'string | null',
        'transportSmsapi?': 'string | null',
        'transportSmsc?': 'string | null',
        'transportSmsmode?': 'string | null',
        'transportSpotHit?': 'string | null',
        'transportTelegram?': 'string | null',
        'transportTelnyx?': 'string | null',
        'transportTermii?': 'string | null',
        'transportTrello?': 'string | null',
        'transportTurboSms?': 'string | null',
        'transportTwilio?': 'string | null',
        'transportTwitter?': 'string | null',
        'transportVonage?': 'string | null',
        'transportWebhook?': 'string | null',
        'transportYunpian?': 'string | null',
        'transportZendesk?': 'string | null',
        'transportZulip?': 'string | null',
      }),
    )
    .output(AlertServiceGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAlertServiceId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiCreditsConsumption: t.procedure
    .input(type({ 'page?': 'number.integer', 'properties[]?': 'string[]' }))
    .output(type(CreditsConsumptionGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCreditsConsumptionId: t.procedure
    .input(type({ id: 'string' }))
    .output(CreditsConsumptionGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHttpMethodCode: t.procedure
    .input(type({ 'page?': 'number.integer', 'properties[]?': 'string[]' }))
    .output(type(HttpMethodCodeGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHttpMethodCodeId: t.procedure
    .input(type({ id: 'string' }))
    .output(HttpMethodCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMediaObject: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(MediaObjectGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMediaObject: t.procedure.output(MediaObjectGetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMediaObjectId: t.procedure
    .input(type({ id: 'string' }))
    .output(MediaObjectGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMediaObjectId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiMonitor: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(MonitorGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMonitor: t.procedure
    .input(MonitorPostSchema)
    .output(MonitorGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusCode: t.procedure
    .input(type({ 'page?': 'number.integer', 'properties[]?': 'string[]' }))
    .output(type(MonitorStatusCodeGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusCodeId: t.procedure
    .input(type({ id: 'string' }))
    .output(MonitorStatusCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusLog: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'monitor?': 'string',
        'monitor[]?': 'string[]',
        'monitorStatusCode?': 'string',
        'monitorStatusCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(MonitorStatusLogGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorStatusLogId: t.procedure
    .input(type({ id: 'string' }))
    .output(MonitorStatusLogGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorTypeCode: t.procedure
    .input(type({ 'page?': 'number.integer', 'properties[]?': 'string[]' }))
    .output(type(MonitorTypeCodeGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorTypeCodeId: t.procedure
    .input(type({ id: 'string' }))
    .output(MonitorTypeCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonitorId: t.procedure
    .input(type({ id: 'string' }))
    .output(MonitorGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMonitorId: t.procedure
    .input(
      type({
        id: 'string',
        'alertPayloadExtended?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2100000 || ctx.mustBe('at most 2100000 characters'),
          ),
        )
          .or('null')
          .describe(
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
          ),
        'alertPayloadShort?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        )
          .or('null')
          .describe(
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
          ),
        'alertServices?': type('string[]').describe(
          'The alert services that are related to this resource.',
        ),
        'allowUnauthenticatedPings?': type('boolean').describe(
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
        ),
        'contentCheckMustNotExist?': type('boolean').describe(
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
        ),
        'contentCheckText?': type('string | null').describe(
          'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        ),
        'contentCheckUrl?': type('string.url | null').describe(
          'The URL that the Web Content monitor type must evaluate for the specified conditions.',
        ),
        'contentCheckXpathFilter?': type('string | null').describe(
          'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        ),
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        'graceSeconds?': type('number.integer | null').describe(
          'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        ),
        'intervalDays?': type('number.integer >= 0 | null').describe(
          'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        ),
        'intervalHours?': type('number.integer >= 0 | null').describe(
          'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        ),
        'intervalMinutes?': type('number.integer >= 0 | null').describe(
          'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        ),
        'intervalMonths?': type('number.integer >= 0 | null').describe(
          'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        ),
        'intervalSeconds?': type('number.integer >= 0 | null').describe(
          'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        ),
        'intervalYears?': type('number.integer >= 0 | null').describe(
          'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        ),
        'isMonitorPaused?': type('boolean').describe(
          'Indicates that the monitor is paused and will not send alerts.',
        ),
        monitorName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the monitor. Max 255 characters.'),
        'monitorNotes?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          ),
        )
          .or('null')
          .describe(
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
          ),
        'publicDescription?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          ),
        )
          .or('null')
          .describe(
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
          ),
        'startMonitorAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
          ),
        timezoneCode: type('string').describe(
          'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
        ),
        'webResponseSecondsLimit?': type('number.integer >= 0 | null').describe(
          'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        ),
        'webResponseUrl?': type('string.url | null').describe(
          'The URL that the Web Response monitor type must evaluate for the specified conditions.',
        ),
      }),
    )
    .output(MonitorGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMonitorId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPartition: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(PartitionGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPartition: t.procedure
    .input(PartitionPostSchema)
    .output(PartitionGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPartitionId: t.procedure
    .input(type({ id: 'string' }))
    .output(PartitionGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPartitionId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        partitionName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the partition. Max 255 characters.'),
        'partitionNotes?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          ),
        )
          .or('null')
          .describe(
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
          ),
      }),
    )
    .output(PartitionGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPartitionId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPing: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'monitor?': 'string',
        'monitor[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(PingGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPing: t.procedure
    .input(PingPostSchema)
    .output(PingGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPingMethodCode: t.procedure
    .input(type({ 'page?': 'number.integer', 'properties[]?': 'string[]' }))
    .output(type(PingMethodCodeGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPingMethodCodeId: t.procedure
    .input(type({ id: 'string' }))
    .output(PingMethodCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPingId: t.procedure
    .input(type({ id: 'string' }))
    .output(PingGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamInvitation: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'inviteeEmail?': 'string',
        'inviteeEmail[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TeamInvitationGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTeamInvitation: t.procedure
    .input(TeamInvitationPostSchema)
    .output(TeamInvitationGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamInvitationId: t.procedure
    .input(type({ id: 'string' }))
    .output(TeamInvitationGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTeamInvitationId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTeamMember: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'userAccount?': 'string',
        'userAccount[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TeamMemberGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberRoleCode: t.procedure
    .input(type({ 'page?': 'number.integer', 'properties[]?': 'string[]' }))
    .output(type(TeamMemberRoleCodeGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberRoleCodeId: t.procedure
    .input(type({ id: 'string' }))
    .output(TeamMemberRoleCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTeamMemberId: t.procedure
    .input(type({ id: 'string' }))
    .output(TeamMemberGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTeamMemberId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        teamMemberRoleCode: type('string | null').describe(
          'The role of the team member on the team.',
        ),
      }),
    )
    .output(TeamMemberGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTeamMemberId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTimezoneCode: t.procedure
    .input(type({ 'page?': 'number.integer', 'properties[]?': 'string[]' }))
    .output(type(TimezoneCodeGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTimezoneCodeId: t.procedure
    .input(type({ id: 'string' }))
    .output(TimezoneCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAlerta: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportAlertaGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportAlerta: t.procedure
    .input(TransportAlertaPostSchema)
    .output(TransportAlertaGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAlertaId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportAlertaGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAlertaId: t.procedure
    .input(
      type({
        id: 'string',
        alertaApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Alerta service.'),
        'alertaCorrelate?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The comma-separated list of related event names for the Alerta service.'),
        'alertaEnvironment?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The environment value for the Alerta service.'),
        alertaEvent: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The event value for the Alerta service.'),
        'alertaGroup?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The group value for the Alerta service.'),
        alertaHost: type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .or('null')
          .describe('The host name for the Alerta service (omit the "https://" part).'),
        'alertaOrigin?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The origin value for the Alerta service.'),
        alertaResource: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The resource value for the Alerta service.'),
        'alertaService?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The comma-separated list of affected services for the Alerta service.'),
        'alertaSeverity?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The severity value for the Alerta service.'),
        'alertaStatus?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The status value for the Alerta service.'),
        'alertaTags?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The comma-separated list of tags for the Alerta service.'),
        'alertaType?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The type value for the Alerta service.'),
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportAlertaGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAlertaId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportAllMySms: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportAllMySmsGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportAllMySms: t.procedure
    .input(TransportAllMySmsPostSchema)
    .output(TransportAllMySmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAllMySmsId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportAllMySmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAllMySmsId: t.procedure
    .input(
      type({
        id: 'string',
        allMySmsApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Allmysms service. Stored in encrypted format.'),
        'allMySmsFrom?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender value (default 36180) for the Allmysms service.'),
        allMySmsLogin: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The login credential for the Allmysms service.'),
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportAllMySmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAllMySmsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportAmazonSns: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportAmazonSnsGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportAmazonSns: t.procedure
    .input(TransportAmazonSnsPostSchema)
    .output(TransportAmazonSnsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportAmazonSnsId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportAmazonSnsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportAmazonSnsId: t.procedure
    .input(
      type({
        id: 'string',
        amazonSnsAccessKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The access key for the Amazon SNS service.'),
        amazonSnsRegion: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The region for the Amazon SNS service.'),
        amazonSnsSecretKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The secret key for the Amazon SNS service. Stored in encrypted format.'),
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportAmazonSnsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportAmazonSnsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportBandwidth: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportBandwidthGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportBandwidth: t.procedure
    .input(TransportBandwidthPostSchema)
    .output(TransportBandwidthGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportBandwidthId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportBandwidthGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportBandwidthId: t.procedure
    .input(
      type({
        id: 'string',
        bandwidthAccountId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The account ID value for the Bandwidth service.'),
        bandwidthApplicationId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The application ID value for the Bandwidth service.'),
        bandwidthFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The from value for the Bandwidth service.'),
        bandwidthPassword: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The password for the Bandwidth service. Stored in encrypted format.'),
        bandwidthUsername: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The username for the Bandwidth service.'),
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportBandwidthGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportBandwidthId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportChatwork: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportChatworkGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportChatwork: t.procedure
    .input(TransportChatworkPostSchema)
    .output(TransportChatworkGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportChatworkId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportChatworkGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportChatworkId: t.procedure
    .input(
      type({
        id: 'string',
        chatworkApiToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API token for the Chatwork service. Stored in encrypted format.'),
        chatworkRoomId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The room ID for the Chatwork service.'),
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportChatworkGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportChatworkId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportClickSend: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportClickSendGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportClickSend: t.procedure
    .input(TransportClickSendPostSchema)
    .output(TransportClickSendGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportClickSendId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportClickSendGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportClickSendId: t.procedure
    .input(
      type({
        id: 'string',
        clickSendApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the ClickSend service. Stored in encrypted format.'),
        clickSendApiUsername: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The API username for the ClickSend service.'),
        'clickSendFrom?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The from value for the ClickSend service.'),
        'clickSendFromEmail?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The from email value where replies must be emailed for the ClickSend service.',
          ),
        'clickSendListId?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The recipient list ID value for the ClickSend service.'),
        'clickSendSource?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The source method of sending value for the ClickSend service.'),
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportClickSendGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportClickSendId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportClickatell: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportClickatellGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportClickatell: t.procedure
    .input(TransportClickatellPostSchema)
    .output(TransportClickatellGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportClickatellId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportClickatellGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportClickatellId: t.procedure
    .input(
      type({
        id: 'string',
        clickatellAccessToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The access token for the Clickatell service. Stored in encrypted format.'),
        clickatellFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The from value for the Clickatell service.'),
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportClickatellGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportClickatellId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportContactEveryone: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportContactEveryoneGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportContactEveryone: t.procedure
    .input(TransportContactEveryonePostSchema)
    .output(TransportContactEveryoneGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportContactEveryoneId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportContactEveryoneGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportContactEveryoneId: t.procedure
    .input(
      type({
        id: 'string',
        'contactEveryoneCategory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
          ),
        'contactEveryoneDiffusionName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
          ),
        contactEveryoneToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the Contact Everyone service. Stored in encrypted format.'),
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportContactEveryoneGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportContactEveryoneId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportDiscord: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportDiscordGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportDiscord: t.procedure
    .input(TransportDiscordPostSchema)
    .output(TransportDiscordGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportDiscordId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportDiscordGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportDiscordId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        discordToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the Discord service. Stored in encrypted format.'),
        discordWebhookId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The webhook ID for the Discord service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportDiscordGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportDiscordId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportEmail: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportEmailGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportEmail: t.procedure
    .input(TransportEmailPostSchema)
    .output(TransportEmailGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEmailId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportEmailGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEmailId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        emailFromAddress: type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender email address for the SMTP Email service.'),
        emailFromName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender name for the SMTP Email service.'),
        emailPassword: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The password for the SMTP Email service. Stored in encrypted format.'),
        emailPort: type('number.integer > 0 | null').describe(
          'The port for the SMTP Email service.',
        ),
        emailServer: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The server for the SMTP Email service.'),
        emailUsername: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The username for the SMTP Email service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportEmailGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEmailId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportEngagespot: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportEngagespotGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportEngagespot: t.procedure
    .input(TransportEngagespotPostSchema)
    .output(TransportEngagespotGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEngagespotId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportEngagespotGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEngagespotId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        engagespotApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the EngageSpot service. Stored in encrypted format.'),
        engagespotCampaignName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The campaign name for the EngageSpot service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportEngagespotGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEngagespotId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportEsendex: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportEsendexGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportEsendex: t.procedure
    .input(TransportEsendexPostSchema)
    .output(TransportEsendexGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportEsendexId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportEsendexGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportEsendexId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        esendexAccountReference: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The account reference that the message should be sent from for the Esendex service.',
          ),
        esendexFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
          ),
        esendexPassword: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API password for the Esendex service. Stored in encrypted format.'),
        esendexUsername: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The account email for the Esendex service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportEsendexGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportEsendexId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportExpo: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportExpoGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportExpo: t.procedure
    .input(TransportExpoPostSchema)
    .output(TransportExpoGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportExpoId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportExpoGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportExpoId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        expoToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the Expo service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportExpoGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportExpoId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFirebase: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportFirebaseGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFirebase: t.procedure
    .input(TransportFirebasePostSchema)
    .output(TransportFirebaseGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFirebaseId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportFirebaseGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFirebaseId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        firebasePassword: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The password for the Firebase service. Stored in encrypted format.'),
        firebaseUsername: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The username for the Firebase service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportFirebaseGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFirebaseId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFortySixElks: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportFortySixElksGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFortySixElks: t.procedure
    .input(TransportFortySixElksPostSchema)
    .output(TransportFortySixElksGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFortySixElksId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportFortySixElksGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFortySixElksId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        fortySixElksApiPassword: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API password for the 46elks service. Stored in encrypted format.'),
        fortySixElksApiUsername: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The API username for the 46elks service.'),
        fortySixElksFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
          ),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportFortySixElksGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFortySixElksId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFreeMobile: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportFreeMobileGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFreeMobile: t.procedure
    .input(TransportFreeMobilePostSchema)
    .output(TransportFreeMobileGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFreeMobileId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportFreeMobileGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFreeMobileId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        freeMobileApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Free Mobile service. Stored in encrypted format.'),
        freeMobileLogin: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The login for the Free Mobile service.'),
        freeMobilePhone: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The phone number for the Free Mobile service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportFreeMobileGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFreeMobileId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportFreshdesk: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportFreshdeskGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportFreshdesk: t.procedure
    .input(TransportFreshdeskPostSchema)
    .output(TransportFreshdeskGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportFreshdeskId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportFreshdeskGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportFreshdeskId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        freshdeskApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Freshdesk service. Stored in encrypted format.'),
        freshdeskEmail: type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The requester email address for the Freshdesk service.'),
        freshdeskHost: type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ).narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('The host name for the Freshdesk service (domain.freshdesk.com).'),
        'freshdeskPriority?': type('string | null').describe(
          'The ticket priority for the Freshdesk service.',
        ),
        'freshdeskType?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The ticket type for the Freshdesk service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportFreshdeskGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportFreshdeskId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGatewayApi: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportGatewayApiGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGatewayApi: t.procedure
    .input(TransportGatewayApiPostSchema)
    .output(TransportGatewayApiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGatewayApiId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportGatewayApiGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGatewayApiId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        gatewayApiFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender name for the Gateway API service.'),
        gatewayApiToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the Gateway API service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportGatewayApiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGatewayApiId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGitter: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportGitterGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGitter: t.procedure
    .input(TransportGitterPostSchema)
    .output(TransportGitterGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGitterId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportGitterGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGitterId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        gitterRoomId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The room ID for the Gitter service.'),
        gitterToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the Gitter service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportGitterGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGitterId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGoogleChat: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportGoogleChatGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGoogleChat: t.procedure
    .input(TransportGoogleChatPostSchema)
    .output(TransportGoogleChatGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGoogleChatId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportGoogleChatGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGoogleChatId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        googleChatAccessKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The access key for the Google Chat service.'),
        googleChatAccessToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The access token for the Google Chat service. Stored in encrypted format.'),
        googleChatSpace: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The space name for the Google Chat service.'),
        'googleChatThreadKey?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The optional thread key for the Google Chat service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportGoogleChatGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGoogleChatId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportGotify: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportGotifyGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportGotify: t.procedure
    .input(TransportGotifyPostSchema)
    .output(TransportGotifyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportGotifyId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportGotifyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportGotifyId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        gotifyApiUrl: type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
          ),
        gotifyAppToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The app token for the Gotify service. Stored in encrypted format.'),
        'gotifyPriority?': type('string | null').describe('The priority for the Gotify service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportGotifyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportGotifyId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportHelpScout: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportHelpScoutGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportHelpScout: t.procedure
    .input(TransportHelpScoutPostSchema)
    .output(TransportHelpScoutGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportHelpScoutId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportHelpScoutGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportHelpScoutId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        helpScoutCustomerEmail: type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The requester customer email address for the HelpScout service.'),
        'helpScoutMailboxId?': type('number.integer > 0 | null').describe(
          'The mailbox ID for the HelpScout service.',
        ),
        helpScoutOauthToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The OAuth token for the HelpScout service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportHelpScoutGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportHelpScoutId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportInfobip: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportInfobipGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportInfobip: t.procedure
    .input(TransportInfobipPostSchema)
    .output(TransportInfobipGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportInfobipId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportInfobipGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportInfobipId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        infobipAuthToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The auth token for the Infobip service. Stored in encrypted format.'),
        infobipFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender value for the Infobip service.'),
        infobipHost: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The host for the Infobip service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportInfobipGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportInfobipId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportIqsms: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportIqsmsGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportIqsms: t.procedure
    .input(TransportIqsmsPostSchema)
    .output(TransportIqsmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportIqsmsId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportIqsmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportIqsmsId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        iqsmsFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender value for the Iqsms service.'),
        iqsmsLogin: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The login for the Iqsms service.'),
        iqsmsPassword: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The password for the Iqsms service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportIqsmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportIqsmsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportKazInfoTeh: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportKazInfoTehGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportKazInfoTeh: t.procedure
    .input(TransportKazInfoTehPostSchema)
    .output(TransportKazInfoTehGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportKazInfoTehId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportKazInfoTehGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportKazInfoTehId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        kazInfoTehFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The from value for the KazInfoTeh service.'),
        kazInfoTehPassword: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The password for the KazInfoTeh service. Stored in encrypted format.'),
        kazInfoTehUsername: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The username for the KazInfoTeh service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportKazInfoTehGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportKazInfoTehId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportLightSms: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportLightSmsGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportLightSms: t.procedure
    .input(TransportLightSmsPostSchema)
    .output(TransportLightSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLightSmsId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportLightSmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLightSmsId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        lightSmsLogin: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The login for the LightSMS service.'),
        lightSmsPhone: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender phone number for the LightSMS service.'),
        lightSmsToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the LightSMS service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportLightSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLightSmsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportLineNotify: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportLineNotifyGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportLineNotify: t.procedure
    .input(TransportLineNotifyPostSchema)
    .output(TransportLineNotifyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLineNotifyId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportLineNotifyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLineNotifyId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        lineNotifyAccessToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The access token for the LINE Notify service. Stored in encrypted format.'),
        'lineNotifyStickerId?': type('string | null').describe(
          'The sticker ID value for the LINE Notify service.',
        ),
        'lineNotifyStickerPackageId?': type('string | null').describe(
          'The sticker package ID value for the LINE Notify service.',
        ),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportLineNotifyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLineNotifyId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportLinkedIn: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportLinkedInGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportLinkedIn: t.procedure
    .input(TransportLinkedInPostSchema)
    .output(TransportLinkedInGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportLinkedInId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportLinkedInGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportLinkedInId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        linkedInToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The access token for the LinkedIn service. Stored in encrypted format.'),
        linkedInUserId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The user ID for the LinkedIn service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportLinkedInGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportLinkedInId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMailjet: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportMailjetGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMailjet: t.procedure
    .input(TransportMailjetPostSchema)
    .output(TransportMailjetGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMailjetId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportMailjetGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMailjetId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        mailjetFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The alphanumeric sender ID for the MailJet service.'),
        mailjetToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The SMS auth token for the MailJet service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportMailjetGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMailjetId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMastodon: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportMastodonGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMastodon: t.procedure
    .input(TransportMastodonPostSchema)
    .output(TransportMastodonGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMastodonId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportMastodonGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMastodonId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        mastodonAccessToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The access token for the Mastodon service. Stored in encrypted format.'),
        mastodonHost: type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .or('null')
          .describe('The host name for the Mastodon service (omit the "https://" part).'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportMastodonGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMastodonId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMattermost: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportMattermostGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMattermost: t.procedure
    .input(TransportMattermostPostSchema)
    .output(TransportMattermostGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMattermostId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportMattermostGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMattermostId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        mattermostAccessToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The access token for the Mattermost service. Stored in encrypted format.'),
        mattermostChannel: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The default channel ID for the Mattermost service.'),
        mattermostHost: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The host for the Mattermost service.'),
        'mattermostPath?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The optional path for the Mattermost service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportMattermostGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMattermostId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMercure: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportMercureGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMercure: t.procedure
    .input(TransportMercurePostSchema)
    .output(TransportMercureGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMercureId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportMercureGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMercureId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        mercureHubJwtToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe(
            'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
          ),
        'mercureHubUrl?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The URL for the hub for the Mercure service.'),
        'mercureTopic?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The optional topic for the Mercure service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportMercureGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMercureId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMessageBird: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportMessageBirdGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMessageBird: t.procedure
    .input(TransportMessageBirdPostSchema)
    .output(TransportMessageBirdGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMessageBirdId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportMessageBirdGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMessageBirdId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        messageBirdFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender value for the MessageBird service.'),
        messageBirdToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the MessageBird service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportMessageBirdGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMessageBirdId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMessageMedia: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportMessageMediaGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMessageMedia: t.procedure
    .input(TransportMessageMediaPostSchema)
    .output(TransportMessageMediaGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMessageMediaId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportMessageMediaGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMessageMediaId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        messageMediaApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the MessageMedia service.'),
        messageMediaApiSecret: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API secret for the MessageMedia service. Stored in encrypted format.'),
        'messageMediaFrom?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The optional registered sender ID for the MessageMedia service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportMessageMediaGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMessageMediaId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMicrosoftTeams: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportMicrosoftTeamsGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMicrosoftTeams: t.procedure
    .input(TransportMicrosoftTeamsPostSchema)
    .output(TransportMicrosoftTeamsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMicrosoftTeamsId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportMicrosoftTeamsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMicrosoftTeamsId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        microsoftTeamsPath: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe(
            "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
          ),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportMicrosoftTeamsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMicrosoftTeamsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportMobyt: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportMobytGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportMobyt: t.procedure
    .input(TransportMobytPostSchema)
    .output(TransportMobytGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportMobytId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportMobytGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportMobytId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        mobytAccessToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The access token for the Mobyt service. Stored in encrypted format.'),
        mobytFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender for the Mobyt service.'),
        mobytTypeQuality: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
          ),
        mobytUserKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The user key for the Mobyt service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportMobytGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportMobytId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOctopush: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportOctopushGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOctopush: t.procedure
    .input(TransportOctopushPostSchema)
    .output(TransportOctopushGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOctopushId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportOctopushGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOctopushId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        octopushApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Octopush service. Stored in encrypted format.'),
        octopushFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender value for the Octopush service.'),
        octopushType: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
          ),
        octopushUserLogin: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The user login (email) for the Octopush service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportOctopushGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOctopushId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOneSignal: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportOneSignalGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOneSignal: t.procedure
    .input(TransportOneSignalPostSchema)
    .output(TransportOneSignalGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOneSignalId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportOneSignalGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOneSignalId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        oneSignalApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API (auth) key for the One Signal service. Stored in encrypted format.'),
        oneSignalAppId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The App ID for the One Signal service.'),
        'oneSignalDefaultRecipientId?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The optional default recipient ID for the One Signal service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportOneSignalGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOneSignalId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOpsgenie: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportOpsgenieGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOpsgenie: t.procedure
    .input(TransportOpsgeniePostSchema)
    .output(TransportOpsgenieGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOpsgenieId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportOpsgenieGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOpsgenieId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        'opsgenieAlias?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The alias for the Opsgenie service.'),
        opsgenieApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Opsgenie service. Stored in encrypted format.'),
        'opsgenieEntity?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The entity for the Opsgenie service.'),
        'opsgenieNote?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The note for the Opsgenie service.'),
        'opsgeniePriority?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The priority for the Opsgenie service.'),
        'opsgenieUser?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The user for the Opsgenie service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportOpsgenieGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOpsgenieId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOrangeSms: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportOrangeSmsGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOrangeSms: t.procedure
    .input(TransportOrangeSmsPostSchema)
    .output(TransportOrangeSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOrangeSmsId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportOrangeSmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOrangeSmsId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        orangeSmsClientId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The app client ID for the Orange SMS service.'),
        orangeSmsClientSecret: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe(
            'The app client secret for the Orange SMS service. Stored in encrypted format.',
          ),
        orangeSmsFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender phone number for the Orange SMS service.'),
        orangeSmsSenderName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender name for the Orange SMS service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportOrangeSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOrangeSmsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportOvhCloud: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportOvhCloudGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportOvhCloud: t.procedure
    .input(TransportOvhCloudPostSchema)
    .output(TransportOvhCloudGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportOvhCloudId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportOvhCloudGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportOvhCloudId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        ovhCloudApplicationKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The application key for the OVHcloud service.'),
        ovhCloudApplicationSecret: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The application secret for the OVHcloud service. Stored in encrypted format.'),
        ovhCloudConsumerKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The consumer key for the OVHcloud service.'),
        'ovhCloudSender?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The optional sender for the OVHcloud service.'),
        ovhCloudServiceName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The service name for the OVHcloud service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportOvhCloudGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportOvhCloudId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPagerDuty: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportPagerDutyGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPagerDuty: t.procedure
    .input(TransportPagerDutyPostSchema)
    .output(TransportPagerDutyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPagerDutyId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportPagerDutyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPagerDutyId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        pagerDutyApiToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API token for the Pager Duty service. Stored in encrypted format.'),
        'pagerDutyDedupKey?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The dedup key for the Pager Duty service.'),
        pagerDutyEventAction: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The event action for the Pager Duty service.'),
        'pagerDutyPayloadClass?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The payload class for the Pager Duty service.'),
        'pagerDutyPayloadComponent?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The payload component for the Pager Duty service.'),
        'pagerDutyPayloadGroup?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The payload group for the Pager Duty service.'),
        'pagerDutyPayloadSeverity?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The payload severity for the Pager Duty service.'),
        'pagerDutyPayloadSource?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The payload source for the Pager Duty service.'),
        pagerDutyRoutingKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The routing key for the Pager Duty service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportPagerDutyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPagerDutyId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPagerTree: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportPagerTreeGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPagerTree: t.procedure
    .input(TransportPagerTreePostSchema)
    .output(TransportPagerTreeGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPagerTreeId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportPagerTreeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPagerTreeId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        pagerTreeAccessToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The access token for the Pager Tree service. Stored in encrypted format.'),
        'pagerTreeAccountUserId?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
          ),
        'pagerTreeRouterId?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
          ),
        'pagerTreeTeamId?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
          ),
        pagerTreeUrgency: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The urgency for the Pager Tree service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportPagerTreeGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPagerTreeId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPlivo: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportPlivoGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPlivo: t.procedure
    .input(TransportPlivoPostSchema)
    .output(TransportPlivoGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPlivoId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportPlivoGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPlivoId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        plivoAuthId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The auth ID for the Plivo service.'),
        plivoAuthToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The auth token for the Plivo service. Stored in encrypted format.'),
        plivoFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender value for the Plivo service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportPlivoGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPlivoId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPushbullet: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportPushbulletGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPushbullet: t.procedure
    .input(TransportPushbulletPostSchema)
    .output(TransportPushbulletGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushbulletId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportPushbulletGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushbulletId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        pushbulletAccessToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The access token for the Pushbullet service. Stored in encrypted format.'),
        'pushbulletEmail?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The recipient email for the Pushbullet service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportPushbulletGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushbulletId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPushover: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportPushoverGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPushover: t.procedure
    .input(TransportPushoverPostSchema)
    .output(TransportPushoverGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushoverId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportPushoverGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushoverId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        pushoverAppToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The app token for the Pushover service. Stored in encrypted format.'),
        pushoverUserKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The user key for the Pushover service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportPushoverGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushoverId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportPushy: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportPushyGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportPushy: t.procedure
    .input(TransportPushyPostSchema)
    .output(TransportPushyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportPushyId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportPushyGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportPushyId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        pushyApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Pushy service. Stored in encrypted format.'),
        pushyTo: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The recipient ID for the Pushy service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportPushyGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportPushyId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportRingCentral: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportRingCentralGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportRingCentral: t.procedure
    .input(TransportRingCentralPostSchema)
    .output(TransportRingCentralGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportRingCentralId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportRingCentralGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportRingCentralId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        ringCentralApiToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API token for the Ring Central service. Stored in encrypted format.'),
        ringCentralFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender value for the Ring Central service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportRingCentralGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportRingCentralId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportRocketChat: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportRocketChatGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportRocketChat: t.procedure
    .input(TransportRocketChatPostSchema)
    .output(TransportRocketChatGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportRocketChatId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportRocketChatGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportRocketChatId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        rocketChatChannel: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The channel for the Rocket Chat service.'),
        rocketChatToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The access token for the Rocket Chat service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportRocketChatGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportRocketChatId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSendberry: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSendberryGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSendberry: t.procedure
    .input(TransportSendberryPostSchema)
    .output(TransportSendberryGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSendberryId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSendberryGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSendberryId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        sendberryAuthKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The auth key for the Sendberry service.'),
        sendberryFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender name or phone number for the Sendberry service.'),
        sendberryPassword: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The password for the Sendberry service. Stored in encrypted format.'),
        sendberryUsername: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The username for the Sendberry service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSendberryGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSendberryId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSendinblue: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSendinblueGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSendinblue: t.procedure
    .input(TransportSendinbluePostSchema)
    .output(TransportSendinblueGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSendinblueId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSendinblueGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSendinblueId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        sendinblueApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Sendinblue service. Stored in encrypted format.'),
        sendinblueSenderPhone: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender phone number for the Sendinblue service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSendinblueGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSendinblueId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSimpleTextin: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSimpleTextinGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSimpleTextin: t.procedure
    .input(TransportSimpleTextinPostSchema)
    .output(TransportSimpleTextinGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSimpleTextinId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSimpleTextinGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSimpleTextinId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        simpleTextinApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the SimpleTextin service. Stored in encrypted format.'),
        'simpleTextinFrom?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The from value for the SimpleTextin service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSimpleTextinGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSimpleTextinId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSinch: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSinchGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSinch: t.procedure
    .input(TransportSinchPostSchema)
    .output(TransportSinchGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSinchId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSinchGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSinchId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        sinchAuthToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The auth token for the Sinch service. Stored in encrypted format.'),
        sinchFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender for the Sinch service.'),
        sinchServicePlanId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The service plan ID for the Sinch service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSinchGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSinchId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSlack: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSlackGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSlack: t.procedure
    .input(TransportSlackPostSchema)
    .output(TransportSlackGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSlackId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSlackGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSlackId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        slackChannel: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
          ),
        slackToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the Slack service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSlackGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSlackId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsBiuras: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSmsBiurasGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsBiuras: t.procedure
    .input(TransportSmsBiurasPostSchema)
    .output(TransportSmsBiurasGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsBiurasId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSmsBiurasGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsBiurasId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        smsBiurasApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the SMSBIURAS service. Stored in encrypted format.'),
        smsBiurasFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender for the SMSBIURAS service.'),
        smsBiurasUid: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The client code for the SMSBIURAS service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSmsBiurasGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsBiurasId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsFactor: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSmsFactorGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsFactor: t.procedure
    .input(TransportSmsFactorPostSchema)
    .output(TransportSmsFactorGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsFactorId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSmsFactorGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsFactorId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        smsFactorPushType: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The push type for the SMSFactor service.'),
        smsFactorSender: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender value for the SMSFactor service.'),
        smsFactorToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the SMSFactor service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSmsFactorGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsFactorId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSms77: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSms77GetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSms77: t.procedure
    .input(TransportSms77PostSchema)
    .output(TransportSms77GetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSms77Id: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSms77GetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSms77Id: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        sms77ApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Sms77 service. Stored in encrypted format.'),
        'sms77From?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The optional sender for the Sms77 service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSms77GetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSms77Id: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsapi: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSmsapiGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsapi: t.procedure
    .input(TransportSmsapiPostSchema)
    .output(TransportSmsapiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsapiId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSmsapiGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsapiId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        smsapiFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender name for the SMS API service.'),
        smsapiToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API token for the SMS API service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSmsapiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsapiId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsc: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSmscGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsc: t.procedure
    .input(TransportSmscPostSchema)
    .output(TransportSmscGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmscId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSmscGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmscId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        smscFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender (NB: text identity, not a phone number) for the Smsc service.'),
        smscLogin: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The login for the Smsc service.'),
        smscPassword: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API password for the Smsc service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSmscGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmscId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSmsmode: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSmsmodeGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSmsmode: t.procedure
    .input(TransportSmsmodePostSchema)
    .output(TransportSmsmodeGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSmsmodeId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSmsmodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSmsmodeId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        smsmodeApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Smsmode service. Stored in encrypted format.'),
        smsmodeFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The from value for the Smsmode service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSmsmodeGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSmsmodeId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportSpotHit: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportSpotHitGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportSpotHit: t.procedure
    .input(TransportSpotHitPostSchema)
    .output(TransportSpotHitGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportSpotHitId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportSpotHitGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportSpotHitId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        spotHitFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
          ),
        spotHitToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API token for the Spot-Hit service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportSpotHitGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportSpotHitId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTelegram: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportTelegramGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTelegram: t.procedure
    .input(TransportTelegramPostSchema)
    .output(TransportTelegramGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTelegramId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportTelegramGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTelegramId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        telegramChatId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The chat ID for the Telegram service.'),
        telegramToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the Telegram service. Stored in encrypted format.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportTelegramGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTelegramId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTelnyx: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportTelnyxGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTelnyx: t.procedure
    .input(TransportTelnyxPostSchema)
    .output(TransportTelnyxGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTelnyxId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportTelnyxGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTelnyxId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        telnyxApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Telnyx service. Stored in encrypted format.'),
        telnyxFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The from value for the Telnyx service.'),
        telnyxMessagingProfileId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
          ),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportTelnyxGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTelnyxId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTermii: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportTermiiGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTermii: t.procedure
    .input(TransportTermiiPostSchema)
    .output(TransportTermiiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTermiiId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportTermiiGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTermiiId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        termiiApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Termii service. Stored in encrypted format.'),
        termiiChannel: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The channel for the Termii service.'),
        termiiFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender value for the Termii service.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
      }),
    )
    .output(TransportTermiiGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTermiiId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTrello: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportTrelloGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTrello: t.procedure
    .input(TransportTrelloPostSchema)
    .output(TransportTrelloGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTrelloId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportTrelloGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTrelloId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
        trelloApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Trello service.'),
        trelloApiToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API token for the Trello service. Stored in encrypted format.'),
        trelloListId: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The list ID for the Trello service.'),
      }),
    )
    .output(TransportTrelloGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTrelloId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTurboSms: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportTurboSmsGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTurboSms: t.procedure
    .input(TransportTurboSmsPostSchema)
    .output(TransportTurboSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTurboSmsId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportTurboSmsGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTurboSmsId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
        turboSmsAuthToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The auth token for the TurboSms service. Stored in encrypted format.'),
        turboSmsFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe(
            'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
          ),
      }),
    )
    .output(TransportTurboSmsGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTurboSmsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTwilio: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportTwilioGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTwilio: t.procedure
    .input(TransportTwilioPostSchema)
    .output(TransportTwilioGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTwilioId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportTwilioGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTwilioId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
        twilioFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender for the Twilio service.'),
        twilioSid: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The SID for the Twilio service.'),
        twilioToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the Twilio service. Stored in encrypted format.'),
      }),
    )
    .output(TransportTwilioGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTwilioId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportTwitter: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportTwitterGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportTwitter: t.procedure
    .input(TransportTwitterPostSchema)
    .output(TransportTwitterGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportTwitterId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportTwitterGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportTwitterId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
        twitterAccessToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The access token for the Twitter service. Stored in encrypted format.'),
      }),
    )
    .output(TransportTwitterGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportTwitterId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportVonage: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportVonageGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportVonage: t.procedure
    .input(TransportVonagePostSchema)
    .output(TransportVonageGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportVonageId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportVonageGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportVonageId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
        vonageFrom: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The sender for the Vonage service.'),
        vonageKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The key for the Vonage service.'),
        vonageSecret: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The secret for the Vonage service. Stored in encrypted format.'),
      }),
    )
    .output(TransportVonageGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportVonageId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportWebhook: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportWebhookGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportWebhook: t.procedure
    .input(TransportWebhookPostSchema)
    .output(TransportWebhookGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportWebhookId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportWebhookGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportWebhookId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        httpMethodCode: type('string').describe('The HTTP request method that must be used.'),
        'mustBeEncryptedValue?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe(
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
          ),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
        'webhookHeaders?': type('string[] | null').describe(
          'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        ),
        webhookUrl: type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The URL for the Webhook service.'),
      }),
    )
    .output(TransportWebhookGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportWebhookId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportYunpian: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportYunpianGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportYunpian: t.procedure
    .input(TransportYunpianPostSchema)
    .output(TransportYunpianGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportYunpianId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportYunpianGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportYunpianId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
        yunpianApiKey: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The API key for the Yunpian service. Stored in encrypted format.'),
      }),
    )
    .output(TransportYunpianGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportYunpianId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportZendesk: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportZendeskGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportZendesk: t.procedure
    .input(TransportZendeskPostSchema)
    .output(TransportZendeskGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportZendeskId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportZendeskGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportZendeskId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
        zendeskEmail: type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The login email address for the Zendesk service.'),
        zendeskHost: type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ).narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe('The host name for the Zendesk service (domain.zendesk.com).'),
        zendeskToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the Zendesk service. Stored in encrypted format.'),
      }),
    )
    .output(TransportZendeskGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportZendeskId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTransportZulip: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'dataSegmentCode?': 'string',
        'dataSegmentCode[]?': 'string[]',
        'partition?': 'string',
        'partition[]?': 'string[]',
        'properties[]?': 'string[]',
      }),
    )
    .output(type(TransportZulipGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTransportZulip: t.procedure
    .input(TransportZulipPostSchema)
    .output(TransportZulipGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransportZulipId: t.procedure
    .input(type({ id: 'string' }))
    .output(TransportZulipGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTransportZulipId: t.procedure
    .input(
      type({
        id: 'string',
        'dataSegmentCode?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        )
          .or('null')
          .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
        transportName: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The name of the transport.'),
        zulipChannel: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The channel for the Zulip service.'),
        zulipEmail: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The email for the Zulip service.'),
        zulipHost: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('The host for the Zulip service.'),
        zulipToken: type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        )
          .or('null')
          .describe('The token for the Zulip service. Stored in encrypted format.'),
      }),
    )
    .output(TransportZulipGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiTransportZulipId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserAccount: t.procedure
    .input(type({ 'page?': 'number.integer', 'properties[]?': 'string[]' }))
    .output(type(UserAccountGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountLevelCode: t.procedure
    .input(type({ 'page?': 'number.integer', 'properties[]?': 'string[]' }))
    .output(type(UserAccountLevelCodeGetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountLevelCodeId: t.procedure
    .input(type({ id: 'string' }))
    .output(UserAccountLevelCodeGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserAccountId: t.procedure
    .input(type({ id: 'string' }))
    .output(UserAccountGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiUserAccountId: t.procedure
    .input(
      type({
        id: 'string',
        'creditsOveragePercentTripSwitch?': type(
          'number.integer >= 1 & number.integer <= 1000 | null',
        ).describe(
          "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
        ),
      }),
    )
    .output(UserAccountGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
