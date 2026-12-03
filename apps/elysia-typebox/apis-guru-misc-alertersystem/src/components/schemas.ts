import { t } from 'elysia'

export const AlertLogGetSchema = t.Object(
  {
    alertLogErrorMessage: t.Optional(
      t.Union([
        t.String({ description: 'The reason why the dispatch of the alert failed.' }),
        t.Null(),
      ]),
    ),
    alertLogMessageId: t.Optional(
      t.Union([
        t.String({
          description:
            'The id of the successfully dispatched message as received from the transport that was used.',
        }),
        t.Null(),
      ]),
    ),
    alertLogStatusCode: t.Optional(t.String({ description: 'The status of the alert log.' })),
    alertService: t.Optional(
      t.String({ description: 'The alert service that is related to this resource.' }),
    ),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    monitor: t.Optional(
      t.String({ description: 'The monitor that is related to this resource instance.' }),
    ),
    partition: t.Optional(
      t.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    ping: t.Optional(
      t.Union([
        t.String({ description: 'The ping that triggered this resource instance.' }),
        t.Null(),
      ]),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    webhookResponseBody: t.Optional(
      t.Union([
        t.String({
          description:
            'The response body returned by a successful request to a webhook URL. Length limited to 1,000 characters.',
        }),
        t.Null(),
      ]),
    ),
    webhookResponseHeaders: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'The response headers returned by a successful request to a webhook URL.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The AlertLog resource is a chronological record of all the alerts that have been triggered, including the status of each alert.',
    deprecated: false,
  },
)

export const AlertLogJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    alertLogErrorMessage: t.Optional(
      t.Union([
        t.String({ description: 'The reason why the dispatch of the alert failed.' }),
        t.Null(),
      ]),
    ),
    alertLogMessageId: t.Optional(
      t.Union([
        t.String({
          description:
            'The id of the successfully dispatched message as received from the transport that was used.',
        }),
        t.Null(),
      ]),
    ),
    alertLogStatusCode: t.Optional(t.String({ description: 'The status of the alert log.' })),
    alertService: t.Optional(
      t.String({ description: 'The alert service that is related to this resource.' }),
    ),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    monitor: t.Optional(
      t.String({ description: 'The monitor that is related to this resource instance.' }),
    ),
    partition: t.Optional(
      t.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    ping: t.Optional(
      t.Union([
        t.String({ description: 'The ping that triggered this resource instance.' }),
        t.Null(),
      ]),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    webhookResponseBody: t.Optional(
      t.Union([
        t.String({
          description:
            'The response body returned by a successful request to a webhook URL. Length limited to 1,000 characters.',
        }),
        t.Null(),
      ]),
    ),
    webhookResponseHeaders: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'The response headers returned by a successful request to a webhook URL.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The AlertLog resource is a chronological record of all the alerts that have been triggered, including the status of each alert.',
    deprecated: false,
  },
)

export const AlertLogStatusCodeGetSchema = t.Object(
  { id: t.ReadonlyOptional(t.String({ readOnly: true })) },
  {
    description:
      'The AlertLogStatusCode resource is a set of codes that describes the outcomes of the dispatching of an alert.',
    deprecated: false,
  },
)

export const AlertLogStatusCodeJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The AlertLogStatusCode resource is a set of codes that describes the outcomes of the dispatching of an alert.',
    deprecated: false,
  },
)

export const AlertServiceGetSchema = t.Object(
  {
    alertServiceName: t.Union([
      t.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      t.Null(),
    ]),
    alertServiceNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    alertServiceTransportCode: t.Union([
      t.String({ description: 'The transport of the alert service.' }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    creditsPerTransportAlert: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
        default: 1,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mediaObjects: t.Optional(
      t.Array(t.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    recipientEmailAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The email address where alerts will be sent.',
      }),
      t.Null(),
    ]),
    recipientPhoneNumber: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      t.Null(),
    ]),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportAlerta: t.Optional(t.Union([t.String(), t.Null()])),
    transportAllMySms: t.Optional(t.Union([t.String(), t.Null()])),
    transportAmazonSns: t.Optional(t.Union([t.String(), t.Null()])),
    transportBandwidth: t.Optional(t.Union([t.String(), t.Null()])),
    transportChatwork: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickSend: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickatell: t.Optional(t.Union([t.String(), t.Null()])),
    transportContactEveryone: t.Optional(t.Union([t.String(), t.Null()])),
    transportDiscord: t.Optional(t.Union([t.String(), t.Null()])),
    transportEmail: t.Optional(t.Union([t.String(), t.Null()])),
    transportEngagespot: t.Optional(t.Union([t.String(), t.Null()])),
    transportEsendex: t.Optional(t.Union([t.String(), t.Null()])),
    transportExpo: t.Optional(t.Union([t.String(), t.Null()])),
    transportFirebase: t.Optional(t.Union([t.String(), t.Null()])),
    transportFortySixElks: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreeMobile: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreshdesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportGatewayApi: t.Optional(t.Union([t.String(), t.Null()])),
    transportGitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportGoogleChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportGotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportHelpScout: t.Optional(t.Union([t.String(), t.Null()])),
    transportInfobip: t.Optional(t.Union([t.String(), t.Null()])),
    transportIqsms: t.Optional(t.Union([t.String(), t.Null()])),
    transportKazInfoTeh: t.Optional(t.Union([t.String(), t.Null()])),
    transportLightSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportLineNotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportLinkedIn: t.Optional(t.Union([t.String(), t.Null()])),
    transportMailjet: t.Optional(t.Union([t.String(), t.Null()])),
    transportMastodon: t.Optional(t.Union([t.String(), t.Null()])),
    transportMattermost: t.Optional(t.Union([t.String(), t.Null()])),
    transportMercure: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageBird: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageMedia: t.Optional(t.Union([t.String(), t.Null()])),
    transportMicrosoftTeams: t.Optional(t.Union([t.String(), t.Null()])),
    transportMobyt: t.Optional(t.Union([t.String(), t.Null()])),
    transportOctopush: t.Optional(t.Union([t.String(), t.Null()])),
    transportOneSignal: t.Optional(t.Union([t.String(), t.Null()])),
    transportOpsgenie: t.Optional(t.Union([t.String(), t.Null()])),
    transportOrangeSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportOvhCloud: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerDuty: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerTree: t.Optional(t.Union([t.String(), t.Null()])),
    transportPlivo: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushbullet: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushover: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushy: t.Optional(t.Union([t.String(), t.Null()])),
    transportRingCentral: t.Optional(t.Union([t.String(), t.Null()])),
    transportRocketChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendberry: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendinblue: t.Optional(t.Union([t.String(), t.Null()])),
    transportSimpleTextin: t.Optional(t.Union([t.String(), t.Null()])),
    transportSinch: t.Optional(t.Union([t.String(), t.Null()])),
    transportSlack: t.Optional(t.Union([t.String(), t.Null()])),
    transportSms77: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsBiuras: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsFactor: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsapi: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsc: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsmode: t.Optional(t.Union([t.String(), t.Null()])),
    transportSpotHit: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelegram: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelnyx: t.Optional(t.Union([t.String(), t.Null()])),
    transportTermii: t.Optional(t.Union([t.String(), t.Null()])),
    transportTrello: t.Optional(t.Union([t.String(), t.Null()])),
    transportTurboSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwilio: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportVonage: t.Optional(t.Union([t.String(), t.Null()])),
    transportWebhook: t.Optional(t.Union([t.String(), t.Null()])),
    transportYunpian: t.Optional(t.Union([t.String(), t.Null()])),
    transportZendesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportZulip: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export const AlertServicePostSchema = t.Object(
  {
    alertServiceName: t.Union([
      t.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      t.Null(),
    ]),
    alertServiceNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    alertServiceTransportCode: t.Union([
      t.String({ description: 'The transport of the alert service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mediaObjects: t.Optional(
      t.Array(t.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    recipientEmailAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The email address where alerts will be sent.',
      }),
      t.Null(),
    ]),
    recipientPhoneNumber: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      t.Null(),
    ]),
    transportAlerta: t.Optional(t.Union([t.String(), t.Null()])),
    transportAllMySms: t.Optional(t.Union([t.String(), t.Null()])),
    transportAmazonSns: t.Optional(t.Union([t.String(), t.Null()])),
    transportBandwidth: t.Optional(t.Union([t.String(), t.Null()])),
    transportChatwork: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickSend: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickatell: t.Optional(t.Union([t.String(), t.Null()])),
    transportContactEveryone: t.Optional(t.Union([t.String(), t.Null()])),
    transportDiscord: t.Optional(t.Union([t.String(), t.Null()])),
    transportEmail: t.Optional(t.Union([t.String(), t.Null()])),
    transportEngagespot: t.Optional(t.Union([t.String(), t.Null()])),
    transportEsendex: t.Optional(t.Union([t.String(), t.Null()])),
    transportExpo: t.Optional(t.Union([t.String(), t.Null()])),
    transportFirebase: t.Optional(t.Union([t.String(), t.Null()])),
    transportFortySixElks: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreeMobile: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreshdesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportGatewayApi: t.Optional(t.Union([t.String(), t.Null()])),
    transportGitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportGoogleChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportGotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportHelpScout: t.Optional(t.Union([t.String(), t.Null()])),
    transportInfobip: t.Optional(t.Union([t.String(), t.Null()])),
    transportIqsms: t.Optional(t.Union([t.String(), t.Null()])),
    transportKazInfoTeh: t.Optional(t.Union([t.String(), t.Null()])),
    transportLightSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportLineNotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportLinkedIn: t.Optional(t.Union([t.String(), t.Null()])),
    transportMailjet: t.Optional(t.Union([t.String(), t.Null()])),
    transportMastodon: t.Optional(t.Union([t.String(), t.Null()])),
    transportMattermost: t.Optional(t.Union([t.String(), t.Null()])),
    transportMercure: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageBird: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageMedia: t.Optional(t.Union([t.String(), t.Null()])),
    transportMicrosoftTeams: t.Optional(t.Union([t.String(), t.Null()])),
    transportMobyt: t.Optional(t.Union([t.String(), t.Null()])),
    transportOctopush: t.Optional(t.Union([t.String(), t.Null()])),
    transportOneSignal: t.Optional(t.Union([t.String(), t.Null()])),
    transportOpsgenie: t.Optional(t.Union([t.String(), t.Null()])),
    transportOrangeSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportOvhCloud: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerDuty: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerTree: t.Optional(t.Union([t.String(), t.Null()])),
    transportPlivo: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushbullet: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushover: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushy: t.Optional(t.Union([t.String(), t.Null()])),
    transportRingCentral: t.Optional(t.Union([t.String(), t.Null()])),
    transportRocketChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendberry: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendinblue: t.Optional(t.Union([t.String(), t.Null()])),
    transportSimpleTextin: t.Optional(t.Union([t.String(), t.Null()])),
    transportSinch: t.Optional(t.Union([t.String(), t.Null()])),
    transportSlack: t.Optional(t.Union([t.String(), t.Null()])),
    transportSms77: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsBiuras: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsFactor: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsapi: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsc: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsmode: t.Optional(t.Union([t.String(), t.Null()])),
    transportSpotHit: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelegram: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelnyx: t.Optional(t.Union([t.String(), t.Null()])),
    transportTermii: t.Optional(t.Union([t.String(), t.Null()])),
    transportTrello: t.Optional(t.Union([t.String(), t.Null()])),
    transportTurboSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwilio: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportVonage: t.Optional(t.Union([t.String(), t.Null()])),
    transportWebhook: t.Optional(t.Union([t.String(), t.Null()])),
    transportYunpian: t.Optional(t.Union([t.String(), t.Null()])),
    transportZendesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportZulip: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export const AlertServicePutSchema = t.Object(
  {
    alertServiceName: t.Union([
      t.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      t.Null(),
    ]),
    alertServiceNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mediaObjects: t.Optional(
      t.Array(t.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    recipientEmailAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The email address where alerts will be sent.',
      }),
      t.Null(),
    ]),
    recipientPhoneNumber: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      t.Null(),
    ]),
    transportAlerta: t.Optional(t.Union([t.String(), t.Null()])),
    transportAllMySms: t.Optional(t.Union([t.String(), t.Null()])),
    transportAmazonSns: t.Optional(t.Union([t.String(), t.Null()])),
    transportBandwidth: t.Optional(t.Union([t.String(), t.Null()])),
    transportChatwork: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickSend: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickatell: t.Optional(t.Union([t.String(), t.Null()])),
    transportContactEveryone: t.Optional(t.Union([t.String(), t.Null()])),
    transportDiscord: t.Optional(t.Union([t.String(), t.Null()])),
    transportEmail: t.Optional(t.Union([t.String(), t.Null()])),
    transportEngagespot: t.Optional(t.Union([t.String(), t.Null()])),
    transportEsendex: t.Optional(t.Union([t.String(), t.Null()])),
    transportExpo: t.Optional(t.Union([t.String(), t.Null()])),
    transportFirebase: t.Optional(t.Union([t.String(), t.Null()])),
    transportFortySixElks: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreeMobile: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreshdesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportGatewayApi: t.Optional(t.Union([t.String(), t.Null()])),
    transportGitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportGoogleChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportGotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportHelpScout: t.Optional(t.Union([t.String(), t.Null()])),
    transportInfobip: t.Optional(t.Union([t.String(), t.Null()])),
    transportIqsms: t.Optional(t.Union([t.String(), t.Null()])),
    transportKazInfoTeh: t.Optional(t.Union([t.String(), t.Null()])),
    transportLightSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportLineNotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportLinkedIn: t.Optional(t.Union([t.String(), t.Null()])),
    transportMailjet: t.Optional(t.Union([t.String(), t.Null()])),
    transportMastodon: t.Optional(t.Union([t.String(), t.Null()])),
    transportMattermost: t.Optional(t.Union([t.String(), t.Null()])),
    transportMercure: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageBird: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageMedia: t.Optional(t.Union([t.String(), t.Null()])),
    transportMicrosoftTeams: t.Optional(t.Union([t.String(), t.Null()])),
    transportMobyt: t.Optional(t.Union([t.String(), t.Null()])),
    transportOctopush: t.Optional(t.Union([t.String(), t.Null()])),
    transportOneSignal: t.Optional(t.Union([t.String(), t.Null()])),
    transportOpsgenie: t.Optional(t.Union([t.String(), t.Null()])),
    transportOrangeSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportOvhCloud: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerDuty: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerTree: t.Optional(t.Union([t.String(), t.Null()])),
    transportPlivo: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushbullet: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushover: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushy: t.Optional(t.Union([t.String(), t.Null()])),
    transportRingCentral: t.Optional(t.Union([t.String(), t.Null()])),
    transportRocketChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendberry: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendinblue: t.Optional(t.Union([t.String(), t.Null()])),
    transportSimpleTextin: t.Optional(t.Union([t.String(), t.Null()])),
    transportSinch: t.Optional(t.Union([t.String(), t.Null()])),
    transportSlack: t.Optional(t.Union([t.String(), t.Null()])),
    transportSms77: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsBiuras: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsFactor: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsapi: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsc: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsmode: t.Optional(t.Union([t.String(), t.Null()])),
    transportSpotHit: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelegram: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelnyx: t.Optional(t.Union([t.String(), t.Null()])),
    transportTermii: t.Optional(t.Union([t.String(), t.Null()])),
    transportTrello: t.Optional(t.Union([t.String(), t.Null()])),
    transportTurboSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwilio: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportVonage: t.Optional(t.Union([t.String(), t.Null()])),
    transportWebhook: t.Optional(t.Union([t.String(), t.Null()])),
    transportYunpian: t.Optional(t.Union([t.String(), t.Null()])),
    transportZendesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportZulip: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export const AlertServiceJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    alertServiceName: t.Union([
      t.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      t.Null(),
    ]),
    alertServiceNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    alertServiceTransportCode: t.Union([
      t.String({ description: 'The transport of the alert service.' }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    creditsPerTransportAlert: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
        default: 1,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mediaObjects: t.Optional(
      t.Array(t.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    recipientEmailAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The email address where alerts will be sent.',
      }),
      t.Null(),
    ]),
    recipientPhoneNumber: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      t.Null(),
    ]),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportAlerta: t.Optional(t.Union([t.String(), t.Null()])),
    transportAllMySms: t.Optional(t.Union([t.String(), t.Null()])),
    transportAmazonSns: t.Optional(t.Union([t.String(), t.Null()])),
    transportBandwidth: t.Optional(t.Union([t.String(), t.Null()])),
    transportChatwork: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickSend: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickatell: t.Optional(t.Union([t.String(), t.Null()])),
    transportContactEveryone: t.Optional(t.Union([t.String(), t.Null()])),
    transportDiscord: t.Optional(t.Union([t.String(), t.Null()])),
    transportEmail: t.Optional(t.Union([t.String(), t.Null()])),
    transportEngagespot: t.Optional(t.Union([t.String(), t.Null()])),
    transportEsendex: t.Optional(t.Union([t.String(), t.Null()])),
    transportExpo: t.Optional(t.Union([t.String(), t.Null()])),
    transportFirebase: t.Optional(t.Union([t.String(), t.Null()])),
    transportFortySixElks: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreeMobile: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreshdesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportGatewayApi: t.Optional(t.Union([t.String(), t.Null()])),
    transportGitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportGoogleChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportGotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportHelpScout: t.Optional(t.Union([t.String(), t.Null()])),
    transportInfobip: t.Optional(t.Union([t.String(), t.Null()])),
    transportIqsms: t.Optional(t.Union([t.String(), t.Null()])),
    transportKazInfoTeh: t.Optional(t.Union([t.String(), t.Null()])),
    transportLightSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportLineNotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportLinkedIn: t.Optional(t.Union([t.String(), t.Null()])),
    transportMailjet: t.Optional(t.Union([t.String(), t.Null()])),
    transportMastodon: t.Optional(t.Union([t.String(), t.Null()])),
    transportMattermost: t.Optional(t.Union([t.String(), t.Null()])),
    transportMercure: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageBird: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageMedia: t.Optional(t.Union([t.String(), t.Null()])),
    transportMicrosoftTeams: t.Optional(t.Union([t.String(), t.Null()])),
    transportMobyt: t.Optional(t.Union([t.String(), t.Null()])),
    transportOctopush: t.Optional(t.Union([t.String(), t.Null()])),
    transportOneSignal: t.Optional(t.Union([t.String(), t.Null()])),
    transportOpsgenie: t.Optional(t.Union([t.String(), t.Null()])),
    transportOrangeSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportOvhCloud: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerDuty: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerTree: t.Optional(t.Union([t.String(), t.Null()])),
    transportPlivo: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushbullet: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushover: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushy: t.Optional(t.Union([t.String(), t.Null()])),
    transportRingCentral: t.Optional(t.Union([t.String(), t.Null()])),
    transportRocketChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendberry: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendinblue: t.Optional(t.Union([t.String(), t.Null()])),
    transportSimpleTextin: t.Optional(t.Union([t.String(), t.Null()])),
    transportSinch: t.Optional(t.Union([t.String(), t.Null()])),
    transportSlack: t.Optional(t.Union([t.String(), t.Null()])),
    transportSms77: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsBiuras: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsFactor: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsapi: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsc: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsmode: t.Optional(t.Union([t.String(), t.Null()])),
    transportSpotHit: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelegram: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelnyx: t.Optional(t.Union([t.String(), t.Null()])),
    transportTermii: t.Optional(t.Union([t.String(), t.Null()])),
    transportTrello: t.Optional(t.Union([t.String(), t.Null()])),
    transportTurboSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwilio: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportVonage: t.Optional(t.Union([t.String(), t.Null()])),
    transportWebhook: t.Optional(t.Union([t.String(), t.Null()])),
    transportYunpian: t.Optional(t.Union([t.String(), t.Null()])),
    transportZendesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportZulip: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export const AlertServiceJsonldPostSchema = t.Object(
  {
    alertServiceName: t.Union([
      t.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      t.Null(),
    ]),
    alertServiceNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    alertServiceTransportCode: t.Union([
      t.String({ description: 'The transport of the alert service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mediaObjects: t.Optional(
      t.Array(t.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    recipientEmailAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The email address where alerts will be sent.',
      }),
      t.Null(),
    ]),
    recipientPhoneNumber: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      t.Null(),
    ]),
    transportAlerta: t.Optional(t.Union([t.String(), t.Null()])),
    transportAllMySms: t.Optional(t.Union([t.String(), t.Null()])),
    transportAmazonSns: t.Optional(t.Union([t.String(), t.Null()])),
    transportBandwidth: t.Optional(t.Union([t.String(), t.Null()])),
    transportChatwork: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickSend: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickatell: t.Optional(t.Union([t.String(), t.Null()])),
    transportContactEveryone: t.Optional(t.Union([t.String(), t.Null()])),
    transportDiscord: t.Optional(t.Union([t.String(), t.Null()])),
    transportEmail: t.Optional(t.Union([t.String(), t.Null()])),
    transportEngagespot: t.Optional(t.Union([t.String(), t.Null()])),
    transportEsendex: t.Optional(t.Union([t.String(), t.Null()])),
    transportExpo: t.Optional(t.Union([t.String(), t.Null()])),
    transportFirebase: t.Optional(t.Union([t.String(), t.Null()])),
    transportFortySixElks: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreeMobile: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreshdesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportGatewayApi: t.Optional(t.Union([t.String(), t.Null()])),
    transportGitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportGoogleChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportGotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportHelpScout: t.Optional(t.Union([t.String(), t.Null()])),
    transportInfobip: t.Optional(t.Union([t.String(), t.Null()])),
    transportIqsms: t.Optional(t.Union([t.String(), t.Null()])),
    transportKazInfoTeh: t.Optional(t.Union([t.String(), t.Null()])),
    transportLightSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportLineNotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportLinkedIn: t.Optional(t.Union([t.String(), t.Null()])),
    transportMailjet: t.Optional(t.Union([t.String(), t.Null()])),
    transportMastodon: t.Optional(t.Union([t.String(), t.Null()])),
    transportMattermost: t.Optional(t.Union([t.String(), t.Null()])),
    transportMercure: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageBird: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageMedia: t.Optional(t.Union([t.String(), t.Null()])),
    transportMicrosoftTeams: t.Optional(t.Union([t.String(), t.Null()])),
    transportMobyt: t.Optional(t.Union([t.String(), t.Null()])),
    transportOctopush: t.Optional(t.Union([t.String(), t.Null()])),
    transportOneSignal: t.Optional(t.Union([t.String(), t.Null()])),
    transportOpsgenie: t.Optional(t.Union([t.String(), t.Null()])),
    transportOrangeSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportOvhCloud: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerDuty: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerTree: t.Optional(t.Union([t.String(), t.Null()])),
    transportPlivo: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushbullet: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushover: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushy: t.Optional(t.Union([t.String(), t.Null()])),
    transportRingCentral: t.Optional(t.Union([t.String(), t.Null()])),
    transportRocketChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendberry: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendinblue: t.Optional(t.Union([t.String(), t.Null()])),
    transportSimpleTextin: t.Optional(t.Union([t.String(), t.Null()])),
    transportSinch: t.Optional(t.Union([t.String(), t.Null()])),
    transportSlack: t.Optional(t.Union([t.String(), t.Null()])),
    transportSms77: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsBiuras: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsFactor: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsapi: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsc: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsmode: t.Optional(t.Union([t.String(), t.Null()])),
    transportSpotHit: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelegram: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelnyx: t.Optional(t.Union([t.String(), t.Null()])),
    transportTermii: t.Optional(t.Union([t.String(), t.Null()])),
    transportTrello: t.Optional(t.Union([t.String(), t.Null()])),
    transportTurboSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwilio: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportVonage: t.Optional(t.Union([t.String(), t.Null()])),
    transportWebhook: t.Optional(t.Union([t.String(), t.Null()])),
    transportYunpian: t.Optional(t.Union([t.String(), t.Null()])),
    transportZendesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportZulip: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export const AlertServiceJsonldPutSchema = t.Object(
  {
    alertServiceName: t.Union([
      t.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      t.Null(),
    ]),
    alertServiceNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mediaObjects: t.Optional(
      t.Array(t.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    recipientEmailAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The email address where alerts will be sent.',
      }),
      t.Null(),
    ]),
    recipientPhoneNumber: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      t.Null(),
    ]),
    transportAlerta: t.Optional(t.Union([t.String(), t.Null()])),
    transportAllMySms: t.Optional(t.Union([t.String(), t.Null()])),
    transportAmazonSns: t.Optional(t.Union([t.String(), t.Null()])),
    transportBandwidth: t.Optional(t.Union([t.String(), t.Null()])),
    transportChatwork: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickSend: t.Optional(t.Union([t.String(), t.Null()])),
    transportClickatell: t.Optional(t.Union([t.String(), t.Null()])),
    transportContactEveryone: t.Optional(t.Union([t.String(), t.Null()])),
    transportDiscord: t.Optional(t.Union([t.String(), t.Null()])),
    transportEmail: t.Optional(t.Union([t.String(), t.Null()])),
    transportEngagespot: t.Optional(t.Union([t.String(), t.Null()])),
    transportEsendex: t.Optional(t.Union([t.String(), t.Null()])),
    transportExpo: t.Optional(t.Union([t.String(), t.Null()])),
    transportFirebase: t.Optional(t.Union([t.String(), t.Null()])),
    transportFortySixElks: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreeMobile: t.Optional(t.Union([t.String(), t.Null()])),
    transportFreshdesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportGatewayApi: t.Optional(t.Union([t.String(), t.Null()])),
    transportGitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportGoogleChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportGotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportHelpScout: t.Optional(t.Union([t.String(), t.Null()])),
    transportInfobip: t.Optional(t.Union([t.String(), t.Null()])),
    transportIqsms: t.Optional(t.Union([t.String(), t.Null()])),
    transportKazInfoTeh: t.Optional(t.Union([t.String(), t.Null()])),
    transportLightSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportLineNotify: t.Optional(t.Union([t.String(), t.Null()])),
    transportLinkedIn: t.Optional(t.Union([t.String(), t.Null()])),
    transportMailjet: t.Optional(t.Union([t.String(), t.Null()])),
    transportMastodon: t.Optional(t.Union([t.String(), t.Null()])),
    transportMattermost: t.Optional(t.Union([t.String(), t.Null()])),
    transportMercure: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageBird: t.Optional(t.Union([t.String(), t.Null()])),
    transportMessageMedia: t.Optional(t.Union([t.String(), t.Null()])),
    transportMicrosoftTeams: t.Optional(t.Union([t.String(), t.Null()])),
    transportMobyt: t.Optional(t.Union([t.String(), t.Null()])),
    transportOctopush: t.Optional(t.Union([t.String(), t.Null()])),
    transportOneSignal: t.Optional(t.Union([t.String(), t.Null()])),
    transportOpsgenie: t.Optional(t.Union([t.String(), t.Null()])),
    transportOrangeSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportOvhCloud: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerDuty: t.Optional(t.Union([t.String(), t.Null()])),
    transportPagerTree: t.Optional(t.Union([t.String(), t.Null()])),
    transportPlivo: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushbullet: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushover: t.Optional(t.Union([t.String(), t.Null()])),
    transportPushy: t.Optional(t.Union([t.String(), t.Null()])),
    transportRingCentral: t.Optional(t.Union([t.String(), t.Null()])),
    transportRocketChat: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendberry: t.Optional(t.Union([t.String(), t.Null()])),
    transportSendinblue: t.Optional(t.Union([t.String(), t.Null()])),
    transportSimpleTextin: t.Optional(t.Union([t.String(), t.Null()])),
    transportSinch: t.Optional(t.Union([t.String(), t.Null()])),
    transportSlack: t.Optional(t.Union([t.String(), t.Null()])),
    transportSms77: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsBiuras: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsFactor: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsapi: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsc: t.Optional(t.Union([t.String(), t.Null()])),
    transportSmsmode: t.Optional(t.Union([t.String(), t.Null()])),
    transportSpotHit: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelegram: t.Optional(t.Union([t.String(), t.Null()])),
    transportTelnyx: t.Optional(t.Union([t.String(), t.Null()])),
    transportTermii: t.Optional(t.Union([t.String(), t.Null()])),
    transportTrello: t.Optional(t.Union([t.String(), t.Null()])),
    transportTurboSms: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwilio: t.Optional(t.Union([t.String(), t.Null()])),
    transportTwitter: t.Optional(t.Union([t.String(), t.Null()])),
    transportVonage: t.Optional(t.Union([t.String(), t.Null()])),
    transportWebhook: t.Optional(t.Union([t.String(), t.Null()])),
    transportYunpian: t.Optional(t.Union([t.String(), t.Null()])),
    transportZendesk: t.Optional(t.Union([t.String(), t.Null()])),
    transportZulip: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export const AlertServiceTransportCodeGetSchema = t.Object(
  {
    codeName: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The AlertServiceTransportCode resource is a set of codes that describes the type of transport that is used by an alert service.',
    deprecated: false,
  },
)

export const AlertServiceTransportCodeJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    codeName: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The AlertServiceTransportCode resource is a set of codes that describes the type of transport that is used by an alert service.',
    deprecated: false,
  },
)

export const CreditsConsumptionGetSchema = t.Object(
  {
    createdAt: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description:
            'When the resource instance was created. This date-time is in the UTC timezone.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    creditsConsumptionEventCode: t.ReadonlyOptional(
      t.Union([
        t.String({ description: 'The type of event that consumed the credits.', readOnly: true }),
        t.Null(),
      ]),
    ),
    creditsConsumptionNotes: t.Optional(
      t.Union([
        t.String({ description: 'Notes that add additional information to the resource.' }),
        t.Null(),
      ]),
    ),
    creditsEventId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'The ID of the event (Ping resource or AlertLog resource) that consumed the credits.',
        }),
        t.Null(),
      ]),
    ),
    creditsEventIri: t.Optional(
      t.Union([
        t.String({ description: 'The IRI of the event that is related to this resource.' }),
        t.Null(),
      ]),
    ),
    creditsUsed: t.ReadonlyOptional(
      t.Union([
        t.String({ description: 'The number of credits that were consumed.', readOnly: true }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The CreditsConsumption resource is a chronological record of all the credits that have been consumed, including the reason for the consumption.',
    deprecated: false,
  },
)

export const CreditsConsumptionJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.ReadonlyOptional(
      t.Union([
        t.Date({
          description:
            'When the resource instance was created. This date-time is in the UTC timezone.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    creditsConsumptionEventCode: t.ReadonlyOptional(
      t.Union([
        t.String({ description: 'The type of event that consumed the credits.', readOnly: true }),
        t.Null(),
      ]),
    ),
    creditsConsumptionNotes: t.Optional(
      t.Union([
        t.String({ description: 'Notes that add additional information to the resource.' }),
        t.Null(),
      ]),
    ),
    creditsEventId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'The ID of the event (Ping resource or AlertLog resource) that consumed the credits.',
        }),
        t.Null(),
      ]),
    ),
    creditsEventIri: t.Optional(
      t.Union([
        t.String({ description: 'The IRI of the event that is related to this resource.' }),
        t.Null(),
      ]),
    ),
    creditsUsed: t.ReadonlyOptional(
      t.Union([
        t.String({ description: 'The number of credits that were consumed.', readOnly: true }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The CreditsConsumption resource is a chronological record of all the credits that have been consumed, including the reason for the consumption.',
    deprecated: false,
  },
)

export const HttpMethodCodeGetSchema = t.Object(
  {
    codeName: t.ReadonlyOptional(
      t.String({ description: 'The name of the code.', readOnly: true }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ description: 'The unique identifier of the resource instance.' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The HttpMethodCode resource is a set of codes that describes the possible methods that can used used when making an HTTP request.',
    deprecated: false,
  },
)

export const HttpMethodCodeJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    codeName: t.ReadonlyOptional(
      t.String({ description: 'The name of the code.', readOnly: true }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ description: 'The unique identifier of the resource instance.' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The HttpMethodCode resource is a set of codes that describes the possible methods that can used used when making an HTTP request.',
    deprecated: false,
  },
)

export const MediaObjectGetSchema = t.Object(
  {
    contentUrl: t.Optional(
      t.Union([t.String({ description: 'Where the media file can be accessed.' }), t.Null()]),
    ),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    fileSize: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'The size of the media file.' }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    keywords: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'A string of keywords that can be used to search for a resource. Max 100 characters.',
        }),
        t.Null(),
      ]),
    ),
    mimeType: t.Optional(
      t.Union([t.String({ description: 'The mime type of the media file.' }), t.Null()]),
    ),
    originalName: t.Optional(
      t.Union([t.String({ description: 'The original name of the media file.' }), t.Null()]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The MediaObject resource is a collection of media objects that can be attached to alerts that are dispatched via an email transport.',
    deprecated: false,
  },
)

export const MediaObjectJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    contentUrl: t.Optional(
      t.Union([t.String({ description: 'Where the media file can be accessed.' }), t.Null()]),
    ),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    fileSize: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'The size of the media file.' }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    keywords: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'A string of keywords that can be used to search for a resource. Max 100 characters.',
        }),
        t.Null(),
      ]),
    ),
    mimeType: t.Optional(
      t.Union([t.String({ description: 'The mime type of the media file.' }), t.Null()]),
    ),
    originalName: t.Optional(
      t.Union([t.String({ description: 'The original name of the media file.' }), t.Null()]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The MediaObject resource is a collection of media objects that can be attached to alerts that are dispatched via an email transport.',
    deprecated: false,
  },
)

export const MonitorGetSchema = t.Object(
  {
    alertPayloadExtended: t.Optional(
      t.Union([
        t.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        t.Null(),
      ]),
    ),
    alertPayloadShort: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        t.Null(),
      ]),
    ),
    alertServices: t.Optional(
      t.Array(t.String(), { description: 'The alert services that are related to this resource.' }),
    ),
    allowUnauthenticatedPings: t.Optional(
      t.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: t.Optional(
      t.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: t.Optional(
      t.Union([
        t.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckXpathFilter: t.Optional(
      t.Union([
        t.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    graceSeconds: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        t.Null(),
      ]),
    ),
    humanizedInterval: t.ReadonlyOptional(
      t.Union([
        t.String({
          description: 'The expected ping / run interval of this monitor in human readable form.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    internalMonitorName: t.Optional(
      t.String({
        description:
          'The internal name of the monitor. This name is used in alerts when you use the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. The monitorName field is used when you use your own alert services.',
      }),
    ),
    intervalDays: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalHours: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMinutes: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMonths: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalSeconds: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalYears: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    isMonitorPaused: t.Optional(
      t.Boolean({ description: 'Indicates that the monitor is paused and will not send alerts.' }),
    ),
    lastPingAt: t.Optional(
      t.Union([
        t.Date({
          description: 'When the last ping was received. This date-time is in the UTC timezone.',
        }),
        t.Null(),
      ]),
    ),
    monitorName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      t.Null(),
    ]),
    monitorNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    monitorStatusCode: t.Optional(t.String({ description: 'The status of the monitor.' })),
    monitorTypeCode: t.Union([t.String({ description: 'The type of the monitor.' }), t.Null()]),
    nextPingAt: t.Optional(
      t.Union([
        t.Date({
          description: 'When the next ping is expected. This date-time is in the UTC timezone.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pingSecret: t.Optional(
      t.String({
        description:
          'A secret key that can be sent in the X_PING_SECRET HTTP request header of a ping for additional security. Sending the secret is recommended for unauthenticated ping requests. It is redundant for OAuth authenticated ping requests that have the "Authorization: Bearer" header.',
      }),
    ),
    publicDescription: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    startMonitorAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        t.Null(),
      ]),
    ),
    startMonitorAtUtc: t.Optional(
      t.Union([
        t.Date({ description: 'The startMonitorAt date-time in the UTC timezone.' }),
        t.Null(),
      ]),
    ),
    systemMessages: t.Optional(
      t.Array(t.String(), { description: 'Service notes regarding the resource.' }),
    ),
    timezoneCode: t.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        t.Null(),
      ]),
    ),
    webResponseUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export const MonitorPostSchema = t.Object(
  {
    alertPayloadExtended: t.Optional(
      t.Union([
        t.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        t.Null(),
      ]),
    ),
    alertPayloadShort: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        t.Null(),
      ]),
    ),
    alertServices: t.Optional(
      t.Array(t.String(), { description: 'The alert services that are related to this resource.' }),
    ),
    allowUnauthenticatedPings: t.Optional(
      t.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: t.Optional(
      t.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: t.Optional(
      t.Union([
        t.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckXpathFilter: t.Optional(
      t.Union([
        t.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    graceSeconds: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        t.Null(),
      ]),
    ),
    intervalDays: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalHours: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMinutes: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMonths: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalSeconds: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalYears: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    isMonitorPaused: t.Optional(
      t.Boolean({ description: 'Indicates that the monitor is paused and will not send alerts.' }),
    ),
    monitorName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      t.Null(),
    ]),
    monitorNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    monitorTypeCode: t.Union([t.String({ description: 'The type of the monitor.' }), t.Null()]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    publicDescription: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    startMonitorAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        t.Null(),
      ]),
    ),
    timezoneCode: t.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        t.Null(),
      ]),
    ),
    webResponseUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export const MonitorPutSchema = t.Object(
  {
    alertPayloadExtended: t.Optional(
      t.Union([
        t.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        t.Null(),
      ]),
    ),
    alertPayloadShort: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        t.Null(),
      ]),
    ),
    alertServices: t.Optional(
      t.Array(t.String(), { description: 'The alert services that are related to this resource.' }),
    ),
    allowUnauthenticatedPings: t.Optional(
      t.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: t.Optional(
      t.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: t.Optional(
      t.Union([
        t.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckXpathFilter: t.Optional(
      t.Union([
        t.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    graceSeconds: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        t.Null(),
      ]),
    ),
    intervalDays: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalHours: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMinutes: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMonths: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalSeconds: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalYears: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    isMonitorPaused: t.Optional(
      t.Boolean({ description: 'Indicates that the monitor is paused and will not send alerts.' }),
    ),
    monitorName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      t.Null(),
    ]),
    monitorNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    publicDescription: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    startMonitorAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        t.Null(),
      ]),
    ),
    timezoneCode: t.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        t.Null(),
      ]),
    ),
    webResponseUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export const MonitorJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    alertPayloadExtended: t.Optional(
      t.Union([
        t.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        t.Null(),
      ]),
    ),
    alertPayloadShort: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        t.Null(),
      ]),
    ),
    alertServices: t.Optional(
      t.Array(t.String(), { description: 'The alert services that are related to this resource.' }),
    ),
    allowUnauthenticatedPings: t.Optional(
      t.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: t.Optional(
      t.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: t.Optional(
      t.Union([
        t.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckXpathFilter: t.Optional(
      t.Union([
        t.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    graceSeconds: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        t.Null(),
      ]),
    ),
    humanizedInterval: t.ReadonlyOptional(
      t.Union([
        t.String({
          description: 'The expected ping / run interval of this monitor in human readable form.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    internalMonitorName: t.Optional(
      t.String({
        description:
          'The internal name of the monitor. This name is used in alerts when you use the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. The monitorName field is used when you use your own alert services.',
      }),
    ),
    intervalDays: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalHours: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMinutes: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMonths: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalSeconds: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalYears: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    isMonitorPaused: t.Optional(
      t.Boolean({ description: 'Indicates that the monitor is paused and will not send alerts.' }),
    ),
    lastPingAt: t.Optional(
      t.Union([
        t.Date({
          description: 'When the last ping was received. This date-time is in the UTC timezone.',
        }),
        t.Null(),
      ]),
    ),
    monitorName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      t.Null(),
    ]),
    monitorNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    monitorStatusCode: t.Optional(t.String({ description: 'The status of the monitor.' })),
    monitorTypeCode: t.Union([t.String({ description: 'The type of the monitor.' }), t.Null()]),
    nextPingAt: t.Optional(
      t.Union([
        t.Date({
          description: 'When the next ping is expected. This date-time is in the UTC timezone.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pingSecret: t.Optional(
      t.String({
        description:
          'A secret key that can be sent in the X_PING_SECRET HTTP request header of a ping for additional security. Sending the secret is recommended for unauthenticated ping requests. It is redundant for OAuth authenticated ping requests that have the "Authorization: Bearer" header.',
      }),
    ),
    publicDescription: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    startMonitorAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        t.Null(),
      ]),
    ),
    startMonitorAtUtc: t.Optional(
      t.Union([
        t.Date({ description: 'The startMonitorAt date-time in the UTC timezone.' }),
        t.Null(),
      ]),
    ),
    systemMessages: t.Optional(
      t.Array(t.String(), { description: 'Service notes regarding the resource.' }),
    ),
    timezoneCode: t.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        t.Null(),
      ]),
    ),
    webResponseUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export const MonitorJsonldPostSchema = t.Object(
  {
    alertPayloadExtended: t.Optional(
      t.Union([
        t.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        t.Null(),
      ]),
    ),
    alertPayloadShort: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        t.Null(),
      ]),
    ),
    alertServices: t.Optional(
      t.Array(t.String(), { description: 'The alert services that are related to this resource.' }),
    ),
    allowUnauthenticatedPings: t.Optional(
      t.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: t.Optional(
      t.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: t.Optional(
      t.Union([
        t.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckXpathFilter: t.Optional(
      t.Union([
        t.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    graceSeconds: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        t.Null(),
      ]),
    ),
    intervalDays: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalHours: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMinutes: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMonths: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalSeconds: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalYears: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    isMonitorPaused: t.Optional(
      t.Boolean({ description: 'Indicates that the monitor is paused and will not send alerts.' }),
    ),
    monitorName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      t.Null(),
    ]),
    monitorNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    monitorTypeCode: t.Union([t.String({ description: 'The type of the monitor.' }), t.Null()]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    publicDescription: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    startMonitorAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        t.Null(),
      ]),
    ),
    timezoneCode: t.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        t.Null(),
      ]),
    ),
    webResponseUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export const MonitorJsonldPutSchema = t.Object(
  {
    alertPayloadExtended: t.Optional(
      t.Union([
        t.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        t.Null(),
      ]),
    ),
    alertPayloadShort: t.Optional(
      t.Union([
        t.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        t.Null(),
      ]),
    ),
    alertServices: t.Optional(
      t.Array(t.String(), { description: 'The alert services that are related to this resource.' }),
    ),
    allowUnauthenticatedPings: t.Optional(
      t.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: t.Optional(
      t.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: t.Optional(
      t.Union([
        t.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
    contentCheckXpathFilter: t.Optional(
      t.Union([
        t.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    graceSeconds: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        t.Null(),
      ]),
    ),
    intervalDays: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalHours: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMinutes: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalMonths: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalSeconds: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    intervalYears: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        t.Null(),
      ]),
    ),
    isMonitorPaused: t.Optional(
      t.Boolean({ description: 'Indicates that the monitor is paused and will not send alerts.' }),
    ),
    monitorName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      t.Null(),
    ]),
    monitorNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    publicDescription: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    startMonitorAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        t.Null(),
      ]),
    ),
    timezoneCode: t.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        t.Null(),
      ]),
    ),
    webResponseUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          externalDocs: { url: 'https://schema.org/url' },
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export const MonitorStatusCodeGetSchema = t.Object(
  {
    codeDescription: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The MonitorStatusCode resource is a set of codes that describes the possible statuses of a monitor.',
    deprecated: false,
  },
)

export const MonitorStatusCodeJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    codeDescription: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The MonitorStatusCode resource is a set of codes that describes the possible statuses of a monitor.',
    deprecated: false,
  },
)

export const MonitorStatusLogGetSchema = t.Object(
  {
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    monitor: t.Optional(
      t.String({ description: 'The monitor that is related to this resource instance.' }),
    ),
    monitorStatusCode: t.Optional(t.String({ description: 'The status of the monitor.' })),
    partition: t.Optional(
      t.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    ping: t.Optional(
      t.Union([
        t.String({ description: 'The ping that triggered this resource instance.' }),
        t.Null(),
      ]),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The MonitorStatusLog resource is a chronological record of all the changes in status that monitors have undergone.',
    deprecated: false,
  },
)

export const MonitorStatusLogJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    monitor: t.Optional(
      t.String({ description: 'The monitor that is related to this resource instance.' }),
    ),
    monitorStatusCode: t.Optional(t.String({ description: 'The status of the monitor.' })),
    partition: t.Optional(
      t.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    ping: t.Optional(
      t.Union([
        t.String({ description: 'The ping that triggered this resource instance.' }),
        t.Null(),
      ]),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The MonitorStatusLog resource is a chronological record of all the changes in status that monitors have undergone.',
    deprecated: false,
  },
)

export const MonitorTypeCodeGetSchema = t.Object(
  {
    codeDescription: t.ReadonlyOptional(t.String({ readOnly: true })),
    codeDescriptionExpanded: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The MonitorTypeCode resource is a set of codes that describes the different types of monitors that are available.',
    deprecated: false,
  },
)

export const MonitorTypeCodeJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    codeDescription: t.ReadonlyOptional(t.String({ readOnly: true })),
    codeDescriptionExpanded: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The MonitorTypeCode resource is a set of codes that describes the different types of monitors that are available.',
    deprecated: false,
  },
)

export const PartitionGetSchema = t.Object(
  {
    alertServices: t.Optional(
      t.Array(t.String(), { description: 'The alert services that are related to this resource.' }),
    ),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    monitors: t.Optional(
      t.Array(t.String(), { description: 'The monitors that are associated with this partition.' }),
    ),
    partitionName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the partition. Max 255 characters.' }),
      t.Null(),
    ]),
    partitionNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    teamInvitations: t.Optional(
      t.Array(t.String(), {
        description: 'The team invitations that are related to this resource.',
      }),
    ),
    teamMembers: t.Optional(
      t.Array(t.String(), { description: 'The team members of this resource.' }),
    ),
  },
  {
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export const PartitionPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partitionName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the partition. Max 255 characters.' }),
      t.Null(),
    ]),
    partitionNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export const PartitionPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partitionName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the partition. Max 255 characters.' }),
      t.Null(),
    ]),
    partitionNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export const PartitionJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    alertServices: t.Optional(
      t.Array(t.String(), { description: 'The alert services that are related to this resource.' }),
    ),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    monitors: t.Optional(
      t.Array(t.String(), { description: 'The monitors that are associated with this partition.' }),
    ),
    partitionName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the partition. Max 255 characters.' }),
      t.Null(),
    ]),
    partitionNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    teamInvitations: t.Optional(
      t.Array(t.String(), {
        description: 'The team invitations that are related to this resource.',
      }),
    ),
    teamMembers: t.Optional(
      t.Array(t.String(), { description: 'The team members of this resource.' }),
    ),
  },
  {
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export const PartitionJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partitionName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the partition. Max 255 characters.' }),
      t.Null(),
    ]),
    partitionNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export const PartitionJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partitionName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the partition. Max 255 characters.' }),
      t.Null(),
    ]),
    partitionNotes: t.Optional(
      t.Union([
        t.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export const PingGetSchema = t.Object(
  {
    alertLogs: t.Optional(
      t.Array(t.String(), {
        description: 'The alert logs that are related to this resource instance.',
      }),
    ),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    expectNextPingAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        t.Null(),
      ]),
    ),
    expectNextPingAtEpoch: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    ipAddress: t.Optional(
      t.Union([
        t.String({ description: 'The IP address where this resource originated.' }),
        t.Null(),
      ]),
    ),
    monitor: t.String({ description: 'The monitor that is related to this resource instance.' }),
    monitorStatusLog: t.Optional(
      t.Union([
        t.String({ description: 'The monitor status that resulted from the ping.' }),
        t.Null(),
      ]),
    ),
    partition: t.Optional(
      t.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    pingCustomCode: t.Optional(
      t.Union([
        t.String({
          description:
            'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
        }),
        t.Null(),
      ]),
    ),
    pingCustomPayload: t.Optional(
      t.Union([
        t.String({
          description:
            "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
        }),
        t.Null(),
      ]),
    ),
    pingMethodCode: t.Optional(t.String({ description: 'The method of the ping.' })),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  },
)

export const PingPostSchema = t.Object(
  {
    expectNextPingAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        t.Null(),
      ]),
    ),
    expectNextPingAtEpoch: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        t.Null(),
      ]),
    ),
    monitor: t.String({ description: 'The monitor that is related to this resource instance.' }),
    pingCustomCode: t.Optional(
      t.Union([
        t.String({
          description:
            'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
        }),
        t.Null(),
      ]),
    ),
    pingCustomPayload: t.Optional(
      t.Union([
        t.String({
          description:
            "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  },
)

export const PingJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    alertLogs: t.Optional(
      t.Array(t.String(), {
        description: 'The alert logs that are related to this resource instance.',
      }),
    ),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    expectNextPingAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        t.Null(),
      ]),
    ),
    expectNextPingAtEpoch: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    ipAddress: t.Optional(
      t.Union([
        t.String({ description: 'The IP address where this resource originated.' }),
        t.Null(),
      ]),
    ),
    monitor: t.String({ description: 'The monitor that is related to this resource instance.' }),
    monitorStatusLog: t.Optional(
      t.Union([
        t.String({ description: 'The monitor status that resulted from the ping.' }),
        t.Null(),
      ]),
    ),
    partition: t.Optional(
      t.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    pingCustomCode: t.Optional(
      t.Union([
        t.String({
          description:
            'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
        }),
        t.Null(),
      ]),
    ),
    pingCustomPayload: t.Optional(
      t.Union([
        t.String({
          description:
            "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
        }),
        t.Null(),
      ]),
    ),
    pingMethodCode: t.Optional(t.String({ description: 'The method of the ping.' })),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  },
)

export const PingJsonldPostSchema = t.Object(
  {
    expectNextPingAt: t.Optional(
      t.Union([
        t.Date({
          description:
            'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        t.Null(),
      ]),
    ),
    expectNextPingAtEpoch: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        t.Null(),
      ]),
    ),
    monitor: t.String({ description: 'The monitor that is related to this resource instance.' }),
    pingCustomCode: t.Optional(
      t.Union([
        t.String({
          description:
            'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
        }),
        t.Null(),
      ]),
    ),
    pingCustomPayload: t.Optional(
      t.Union([
        t.String({
          description:
            "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  },
)

export const PingMethodCodeGetSchema = t.Object(
  {
    codeName: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The PingMethodCode resource is a set of codes that describes the different methods of sending pings.',
    deprecated: false,
  },
)

export const PingMethodCodeJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    codeName: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The PingMethodCode resource is a set of codes that describes the different methods of sending pings.',
    deprecated: false,
  },
)

export const TeamInvitationGetSchema = t.Object(
  {
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    inviteeEmail: t.Union([
      t.String({
        format: 'email',
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The email address of the person that is being invited.',
      }),
      t.Null(),
    ]),
    inviteeFirstName: t.Union([
      t.String({ description: 'The first name of the person that is being invited.' }),
      t.Null(),
    ]),
    inviteeLastName: t.Union([
      t.String({ description: 'The last name of the person that is being invited.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    statusAt: t.Optional(
      t.Date({
        description: 'When the current status too effect. This date-time is in the UTC timezone. ',
      }),
    ),
    teamInvitationStatus: t.ReadonlyOptional(
      t.String({ description: 'The current status of the invitation.', readOnly: true }),
    ),
    teamMemberRoleCode: t.Optional(
      t.String({ description: 'The role of the team member on the team.' }),
    ),
  },
  {
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  },
)

export const TeamInvitationPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    inviteeEmail: t.Union([
      t.String({
        format: 'email',
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The email address of the person that is being invited.',
      }),
      t.Null(),
    ]),
    inviteeFirstName: t.Union([
      t.String({ description: 'The first name of the person that is being invited.' }),
      t.Null(),
    ]),
    inviteeLastName: t.Union([
      t.String({ description: 'The last name of the person that is being invited.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    teamMemberRoleCode: t.Optional(
      t.String({ description: 'The role of the team member on the team.' }),
    ),
  },
  {
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  },
)

export const TeamInvitationJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    inviteeEmail: t.Union([
      t.String({
        format: 'email',
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The email address of the person that is being invited.',
      }),
      t.Null(),
    ]),
    inviteeFirstName: t.Union([
      t.String({ description: 'The first name of the person that is being invited.' }),
      t.Null(),
    ]),
    inviteeLastName: t.Union([
      t.String({ description: 'The last name of the person that is being invited.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    statusAt: t.Optional(
      t.Date({
        description: 'When the current status too effect. This date-time is in the UTC timezone. ',
      }),
    ),
    teamInvitationStatus: t.ReadonlyOptional(
      t.String({ description: 'The current status of the invitation.', readOnly: true }),
    ),
    teamMemberRoleCode: t.Optional(
      t.String({ description: 'The role of the team member on the team.' }),
    ),
  },
  {
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  },
)

export const TeamInvitationJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    inviteeEmail: t.Union([
      t.String({
        format: 'email',
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The email address of the person that is being invited.',
      }),
      t.Null(),
    ]),
    inviteeFirstName: t.Union([
      t.String({ description: 'The first name of the person that is being invited.' }),
      t.Null(),
    ]),
    inviteeLastName: t.Union([
      t.String({ description: 'The last name of the person that is being invited.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    teamMemberRoleCode: t.Optional(
      t.String({ description: 'The role of the team member on the team.' }),
    ),
  },
  {
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  },
)

export const TeamMemberGetSchema = t.Object(
  {
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.Optional(
      t.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    teamMemberRoleCode: t.Union([
      t.String({ description: 'The role of the team member on the team.' }),
      t.Null(),
    ]),
    userAccount: t.Optional(
      t.String({ description: 'The user account that is related to this resource.' }),
    ),
  },
  {
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  },
)

export const TeamMemberPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    teamMemberRoleCode: t.Union([
      t.String({ description: 'The role of the team member on the team.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  },
)

export const TeamMemberJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.ReadonlyOptional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.Optional(
      t.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    teamMemberRoleCode: t.Union([
      t.String({ description: 'The role of the team member on the team.' }),
      t.Null(),
    ]),
    userAccount: t.Optional(
      t.String({ description: 'The user account that is related to this resource.' }),
    ),
  },
  {
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  },
)

export const TeamMemberJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    teamMemberRoleCode: t.Union([
      t.String({ description: 'The role of the team member on the team.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  },
)

export const TeamMemberRoleCodeGetSchema = t.Object(
  {
    codeDescription: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The TeamMemberRoleCode resource is a set of codes that describes the different roles that can be assigned to team members of partitions.',
    deprecated: false,
  },
)

export const TeamMemberRoleCodeJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    codeDescription: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The TeamMemberRoleCode resource is a set of codes that describes the different roles that can be assigned to team members of partitions.',
    deprecated: false,
  },
)

export const TimezoneCodeGetSchema = t.Object(
  {
    codeName: t.ReadonlyOptional(
      t.String({ description: 'The name of the code.', readOnly: true }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ description: 'The unique identifier of the resource instance.' }),
        t.Null(),
      ]),
    ),
    offsetFromUtc: t.ReadonlyOptional(
      t.Number({ description: 'The numeric offset from the UTC timezone.', readOnly: true }),
    ),
    timezoneDateString: t.ReadonlyOptional(
      t.String({
        description:
          'The text offset from the UTC timezone that forms part of the ISO 8601 date time format.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'The TimezoneCode resource is a set of codes that describes the different international timezones.',
    deprecated: false,
  },
)

export const TimezoneCodeJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    codeName: t.ReadonlyOptional(
      t.String({ description: 'The name of the code.', readOnly: true }),
    ),
    id: t.Optional(
      t.Union([
        t.String({ description: 'The unique identifier of the resource instance.' }),
        t.Null(),
      ]),
    ),
    offsetFromUtc: t.ReadonlyOptional(
      t.Number({ description: 'The numeric offset from the UTC timezone.', readOnly: true }),
    ),
    timezoneDateString: t.ReadonlyOptional(
      t.String({
        description:
          'The text offset from the UTC timezone that forms part of the ISO 8601 date time format.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'The TimezoneCode resource is a set of codes that describes the different international timezones.',
    deprecated: false,
  },
)

export const TransportAlertaGetSchema = t.Object(
  {
    alertaApiKey: t.Union([
      t.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      t.Null(),
    ]),
    alertaCorrelate: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaEnvironment: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The environment value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaEvent: t.Union([
      t.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    alertaOrigin: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaResource: t.Union([
      t.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaService: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaSeverity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaStatus: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaTags: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export const TransportAlertaPostSchema = t.Object(
  {
    alertaApiKey: t.Union([
      t.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      t.Null(),
    ]),
    alertaCorrelate: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaEnvironment: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The environment value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaEvent: t.Union([
      t.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    alertaOrigin: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaResource: t.Union([
      t.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaService: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaSeverity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaStatus: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaTags: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export const TransportAlertaPutSchema = t.Object(
  {
    alertaApiKey: t.Union([
      t.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      t.Null(),
    ]),
    alertaCorrelate: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaEnvironment: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The environment value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaEvent: t.Union([
      t.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    alertaOrigin: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaResource: t.Union([
      t.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaService: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaSeverity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaStatus: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaTags: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export const TransportAlertaJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    alertaApiKey: t.Union([
      t.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      t.Null(),
    ]),
    alertaCorrelate: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaEnvironment: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The environment value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaEvent: t.Union([
      t.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    alertaOrigin: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaResource: t.Union([
      t.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaService: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaSeverity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaStatus: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaTags: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export const TransportAlertaJsonldPostSchema = t.Object(
  {
    alertaApiKey: t.Union([
      t.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      t.Null(),
    ]),
    alertaCorrelate: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaEnvironment: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The environment value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaEvent: t.Union([
      t.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    alertaOrigin: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaResource: t.Union([
      t.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaService: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaSeverity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaStatus: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaTags: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export const TransportAlertaJsonldPutSchema = t.Object(
  {
    alertaApiKey: t.Union([
      t.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      t.Null(),
    ]),
    alertaCorrelate: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaEnvironment: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The environment value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaEvent: t.Union([
      t.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    alertaOrigin: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaResource: t.Union([
      t.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      t.Null(),
    ]),
    alertaService: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaSeverity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaStatus: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    alertaTags: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        t.Null(),
      ]),
    ),
    alertaType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export const TransportAllMySmsGetSchema = t.Object(
  {
    allMySmsApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    allMySmsFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        t.Null(),
      ]),
    ),
    allMySmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login credential for the Allmysms service.' }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export const TransportAllMySmsPostSchema = t.Object(
  {
    allMySmsApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    allMySmsFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        t.Null(),
      ]),
    ),
    allMySmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login credential for the Allmysms service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export const TransportAllMySmsPutSchema = t.Object(
  {
    allMySmsApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    allMySmsFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        t.Null(),
      ]),
    ),
    allMySmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login credential for the Allmysms service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export const TransportAllMySmsJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    allMySmsApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    allMySmsFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        t.Null(),
      ]),
    ),
    allMySmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login credential for the Allmysms service.' }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export const TransportAllMySmsJsonldPostSchema = t.Object(
  {
    allMySmsApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    allMySmsFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        t.Null(),
      ]),
    ),
    allMySmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login credential for the Allmysms service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export const TransportAllMySmsJsonldPutSchema = t.Object(
  {
    allMySmsApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    allMySmsFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        t.Null(),
      ]),
    ),
    allMySmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login credential for the Allmysms service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export const TransportAmazonSnsGetSchema = t.Object(
  {
    amazonSnsAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsRegion: t.Union([
      t.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsSecretKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export const TransportAmazonSnsPostSchema = t.Object(
  {
    amazonSnsAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsRegion: t.Union([
      t.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsSecretKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export const TransportAmazonSnsPutSchema = t.Object(
  {
    amazonSnsAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsRegion: t.Union([
      t.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsSecretKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export const TransportAmazonSnsJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    amazonSnsAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsRegion: t.Union([
      t.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsSecretKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export const TransportAmazonSnsJsonldPostSchema = t.Object(
  {
    amazonSnsAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsRegion: t.Union([
      t.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsSecretKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export const TransportAmazonSnsJsonldPutSchema = t.Object(
  {
    amazonSnsAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsRegion: t.Union([
      t.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      t.Null(),
    ]),
    amazonSnsSecretKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export const TransportBandwidthGetSchema = t.Object(
  {
    bandwidthAccountId: t.Union([
      t.String({ maxLength: 255, description: 'The account ID value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthApplicationId: t.Union([
      t.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      t.Null(),
    ]),
    bandwidthFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    bandwidthUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export const TransportBandwidthPostSchema = t.Object(
  {
    bandwidthAccountId: t.Union([
      t.String({ maxLength: 255, description: 'The account ID value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthApplicationId: t.Union([
      t.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      t.Null(),
    ]),
    bandwidthFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    bandwidthUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export const TransportBandwidthPutSchema = t.Object(
  {
    bandwidthAccountId: t.Union([
      t.String({ maxLength: 255, description: 'The account ID value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthApplicationId: t.Union([
      t.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      t.Null(),
    ]),
    bandwidthFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    bandwidthUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export const TransportBandwidthJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    bandwidthAccountId: t.Union([
      t.String({ maxLength: 255, description: 'The account ID value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthApplicationId: t.Union([
      t.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      t.Null(),
    ]),
    bandwidthFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    bandwidthUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export const TransportBandwidthJsonldPostSchema = t.Object(
  {
    bandwidthAccountId: t.Union([
      t.String({ maxLength: 255, description: 'The account ID value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthApplicationId: t.Union([
      t.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      t.Null(),
    ]),
    bandwidthFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    bandwidthUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export const TransportBandwidthJsonldPutSchema = t.Object(
  {
    bandwidthAccountId: t.Union([
      t.String({ maxLength: 255, description: 'The account ID value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthApplicationId: t.Union([
      t.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      t.Null(),
    ]),
    bandwidthFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      t.Null(),
    ]),
    bandwidthPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    bandwidthUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export const TransportChatworkGetSchema = t.Object(
  {
    chatworkApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    chatworkRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export const TransportChatworkPostSchema = t.Object(
  {
    chatworkApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    chatworkRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export const TransportChatworkPutSchema = t.Object(
  {
    chatworkApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    chatworkRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export const TransportChatworkJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    chatworkApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    chatworkRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export const TransportChatworkJsonldPostSchema = t.Object(
  {
    chatworkApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    chatworkRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export const TransportChatworkJsonldPutSchema = t.Object(
  {
    chatworkApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    chatworkRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export const TransportClickSendGetSchema = t.Object(
  {
    clickSendApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickSendApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      t.Null(),
    ]),
    clickSendFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        t.Null(),
      ]),
    ),
    clickSendFromEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendListId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendSource: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export const TransportClickSendPostSchema = t.Object(
  {
    clickSendApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickSendApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      t.Null(),
    ]),
    clickSendFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        t.Null(),
      ]),
    ),
    clickSendFromEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendListId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendSource: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export const TransportClickSendPutSchema = t.Object(
  {
    clickSendApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickSendApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      t.Null(),
    ]),
    clickSendFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        t.Null(),
      ]),
    ),
    clickSendFromEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendListId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendSource: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export const TransportClickSendJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    clickSendApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickSendApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      t.Null(),
    ]),
    clickSendFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        t.Null(),
      ]),
    ),
    clickSendFromEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendListId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendSource: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export const TransportClickSendJsonldPostSchema = t.Object(
  {
    clickSendApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickSendApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      t.Null(),
    ]),
    clickSendFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        t.Null(),
      ]),
    ),
    clickSendFromEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendListId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendSource: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export const TransportClickSendJsonldPutSchema = t.Object(
  {
    clickSendApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickSendApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      t.Null(),
    ]),
    clickSendFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        t.Null(),
      ]),
    ),
    clickSendFromEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendListId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    clickSendSource: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        t.Null(),
      ]),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export const TransportClickatellGetSchema = t.Object(
  {
    clickatellAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickatellFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export const TransportClickatellPostSchema = t.Object(
  {
    clickatellAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickatellFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export const TransportClickatellPutSchema = t.Object(
  {
    clickatellAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickatellFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export const TransportClickatellJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    clickatellAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickatellFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export const TransportClickatellJsonldPostSchema = t.Object(
  {
    clickatellAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickatellFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export const TransportClickatellJsonldPutSchema = t.Object(
  {
    clickatellAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    clickatellFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export const TransportContactEveryoneGetSchema = t.Object(
  {
    contactEveryoneCategory: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export const TransportContactEveryonePostSchema = t.Object(
  {
    contactEveryoneCategory: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export const TransportContactEveryonePutSchema = t.Object(
  {
    contactEveryoneCategory: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export const TransportContactEveryoneJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    contactEveryoneCategory: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export const TransportContactEveryoneJsonldPostSchema = t.Object(
  {
    contactEveryoneCategory: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export const TransportContactEveryoneJsonldPutSchema = t.Object(
  {
    contactEveryoneCategory: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        t.Null(),
      ]),
    ),
    contactEveryoneToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export const TransportDiscordGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    discordToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    discordWebhookId: t.Union([
      t.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export const TransportDiscordPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    discordToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    discordWebhookId: t.Union([
      t.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export const TransportDiscordPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    discordToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    discordWebhookId: t.Union([
      t.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export const TransportDiscordJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    discordToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    discordWebhookId: t.Union([
      t.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export const TransportDiscordJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    discordToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    discordWebhookId: t.Union([
      t.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export const TransportDiscordJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    discordToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    discordWebhookId: t.Union([
      t.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export const TransportEmailGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    emailFromAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The sender email address for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailFromName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    emailPort: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'The port for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailServer: t.Union([
      t.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export const TransportEmailPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    emailFromAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The sender email address for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailFromName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    emailPort: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'The port for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailServer: t.Union([
      t.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export const TransportEmailPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    emailFromAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The sender email address for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailFromName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    emailPort: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'The port for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailServer: t.Union([
      t.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export const TransportEmailJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    emailFromAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The sender email address for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailFromName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    emailPort: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'The port for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailServer: t.Union([
      t.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export const TransportEmailJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    emailFromAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The sender email address for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailFromName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    emailPort: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'The port for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailServer: t.Union([
      t.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export const TransportEmailJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    emailFromAddress: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The sender email address for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailFromName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    emailPort: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        exclusiveMinimum: 0,
        description: 'The port for the SMTP Email service.',
      }),
      t.Null(),
    ]),
    emailServer: t.Union([
      t.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      t.Null(),
    ]),
    emailUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export const TransportEngagespotGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    engagespotApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    engagespotCampaignName: t.Union([
      t.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export const TransportEngagespotPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    engagespotApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    engagespotCampaignName: t.Union([
      t.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export const TransportEngagespotPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    engagespotApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    engagespotCampaignName: t.Union([
      t.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export const TransportEngagespotJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    engagespotApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    engagespotCampaignName: t.Union([
      t.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export const TransportEngagespotJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    engagespotApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    engagespotCampaignName: t.Union([
      t.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export const TransportEngagespotJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    engagespotApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    engagespotCampaignName: t.Union([
      t.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export const TransportEsendexGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    esendexAccountReference: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    esendexUsername: t.Union([
      t.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export const TransportEsendexPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    esendexAccountReference: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    esendexUsername: t.Union([
      t.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export const TransportEsendexPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    esendexAccountReference: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    esendexUsername: t.Union([
      t.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export const TransportEsendexJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    esendexAccountReference: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    esendexUsername: t.Union([
      t.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export const TransportEsendexJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    esendexAccountReference: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    esendexUsername: t.Union([
      t.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export const TransportEsendexJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    esendexAccountReference: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      t.Null(),
    ]),
    esendexPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    esendexUsername: t.Union([
      t.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export const TransportExpoGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    expoToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export const TransportExpoPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    expoToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export const TransportExpoPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    expoToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export const TransportExpoJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    expoToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export const TransportExpoJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    expoToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export const TransportExpoJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    expoToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export const TransportFirebaseGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    firebasePassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    firebaseUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export const TransportFirebasePostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    firebasePassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    firebaseUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export const TransportFirebasePutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    firebasePassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    firebaseUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export const TransportFirebaseJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    firebasePassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    firebaseUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export const TransportFirebaseJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    firebasePassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    firebaseUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export const TransportFirebaseJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    firebasePassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    firebaseUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export const TransportFortySixElksGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    fortySixElksApiPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    fortySixElksApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      t.Null(),
    ]),
    fortySixElksFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export const TransportFortySixElksPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    fortySixElksApiPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    fortySixElksApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      t.Null(),
    ]),
    fortySixElksFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export const TransportFortySixElksPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    fortySixElksApiPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    fortySixElksApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      t.Null(),
    ]),
    fortySixElksFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export const TransportFortySixElksJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    fortySixElksApiPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    fortySixElksApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      t.Null(),
    ]),
    fortySixElksFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export const TransportFortySixElksJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    fortySixElksApiPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    fortySixElksApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      t.Null(),
    ]),
    fortySixElksFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export const TransportFortySixElksJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    fortySixElksApiPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    fortySixElksApiUsername: t.Union([
      t.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      t.Null(),
    ]),
    fortySixElksFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export const TransportFreeMobileGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freeMobileApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freeMobileLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      t.Null(),
    ]),
    freeMobilePhone: t.Union([
      t.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export const TransportFreeMobilePostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freeMobileApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freeMobileLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      t.Null(),
    ]),
    freeMobilePhone: t.Union([
      t.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export const TransportFreeMobilePutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freeMobileApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freeMobileLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      t.Null(),
    ]),
    freeMobilePhone: t.Union([
      t.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export const TransportFreeMobileJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freeMobileApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freeMobileLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      t.Null(),
    ]),
    freeMobilePhone: t.Union([
      t.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export const TransportFreeMobileJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freeMobileApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freeMobileLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      t.Null(),
    ]),
    freeMobilePhone: t.Union([
      t.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export const TransportFreeMobileJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freeMobileApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freeMobileLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      t.Null(),
    ]),
    freeMobilePhone: t.Union([
      t.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export const TransportFreshdeskGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freshdeskApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freshdeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester email address for the Freshdesk service.',
      }),
      t.Null(),
    ]),
    freshdeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      t.Null(),
    ]),
    freshdeskPriority: t.Optional(
      t.Union([
        t.String({ description: 'The ticket priority for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    freshdeskType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export const TransportFreshdeskPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freshdeskApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freshdeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester email address for the Freshdesk service.',
      }),
      t.Null(),
    ]),
    freshdeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      t.Null(),
    ]),
    freshdeskPriority: t.Optional(
      t.Union([
        t.String({ description: 'The ticket priority for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    freshdeskType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export const TransportFreshdeskPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freshdeskApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freshdeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester email address for the Freshdesk service.',
      }),
      t.Null(),
    ]),
    freshdeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      t.Null(),
    ]),
    freshdeskPriority: t.Optional(
      t.Union([
        t.String({ description: 'The ticket priority for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    freshdeskType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export const TransportFreshdeskJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freshdeskApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freshdeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester email address for the Freshdesk service.',
      }),
      t.Null(),
    ]),
    freshdeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      t.Null(),
    ]),
    freshdeskPriority: t.Optional(
      t.Union([
        t.String({ description: 'The ticket priority for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    freshdeskType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export const TransportFreshdeskJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freshdeskApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freshdeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester email address for the Freshdesk service.',
      }),
      t.Null(),
    ]),
    freshdeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      t.Null(),
    ]),
    freshdeskPriority: t.Optional(
      t.Union([
        t.String({ description: 'The ticket priority for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    freshdeskType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export const TransportFreshdeskJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    freshdeskApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    freshdeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester email address for the Freshdesk service.',
      }),
      t.Null(),
    ]),
    freshdeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      t.Null(),
    ]),
    freshdeskPriority: t.Optional(
      t.Union([
        t.String({ description: 'The ticket priority for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    freshdeskType: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export const TransportGatewayApiGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gatewayApiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      t.Null(),
    ]),
    gatewayApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export const TransportGatewayApiPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gatewayApiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      t.Null(),
    ]),
    gatewayApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export const TransportGatewayApiPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gatewayApiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      t.Null(),
    ]),
    gatewayApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export const TransportGatewayApiJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gatewayApiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      t.Null(),
    ]),
    gatewayApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export const TransportGatewayApiJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gatewayApiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      t.Null(),
    ]),
    gatewayApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export const TransportGatewayApiJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gatewayApiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      t.Null(),
    ]),
    gatewayApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export const TransportGitterGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gitterRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      t.Null(),
    ]),
    gitterToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export const TransportGitterPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gitterRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      t.Null(),
    ]),
    gitterToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export const TransportGitterPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gitterRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      t.Null(),
    ]),
    gitterToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export const TransportGitterJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gitterRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      t.Null(),
    ]),
    gitterToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export const TransportGitterJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gitterRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      t.Null(),
    ]),
    gitterToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export const TransportGitterJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gitterRoomId: t.Union([
      t.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      t.Null(),
    ]),
    gitterToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export const TransportGoogleChatGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    googleChatAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    googleChatSpace: t.Union([
      t.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatThreadKey: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export const TransportGoogleChatPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    googleChatAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    googleChatSpace: t.Union([
      t.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatThreadKey: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export const TransportGoogleChatPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    googleChatAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    googleChatSpace: t.Union([
      t.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatThreadKey: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export const TransportGoogleChatJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    googleChatAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    googleChatSpace: t.Union([
      t.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatThreadKey: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export const TransportGoogleChatJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    googleChatAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    googleChatSpace: t.Union([
      t.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatThreadKey: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export const TransportGoogleChatJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    googleChatAccessKey: t.Union([
      t.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    googleChatSpace: t.Union([
      t.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      t.Null(),
    ]),
    googleChatThreadKey: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export const TransportGotifyGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gotifyApiUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/url' },
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
      }),
      t.Null(),
    ]),
    gotifyAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    gotifyPriority: t.Optional(
      t.Union([t.String({ description: 'The priority for the Gotify service.' }), t.Null()]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export const TransportGotifyPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gotifyApiUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/url' },
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
      }),
      t.Null(),
    ]),
    gotifyAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    gotifyPriority: t.Optional(
      t.Union([t.String({ description: 'The priority for the Gotify service.' }), t.Null()]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export const TransportGotifyPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gotifyApiUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/url' },
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
      }),
      t.Null(),
    ]),
    gotifyAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    gotifyPriority: t.Optional(
      t.Union([t.String({ description: 'The priority for the Gotify service.' }), t.Null()]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export const TransportGotifyJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gotifyApiUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/url' },
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
      }),
      t.Null(),
    ]),
    gotifyAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    gotifyPriority: t.Optional(
      t.Union([t.String({ description: 'The priority for the Gotify service.' }), t.Null()]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export const TransportGotifyJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gotifyApiUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/url' },
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
      }),
      t.Null(),
    ]),
    gotifyAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    gotifyPriority: t.Optional(
      t.Union([t.String({ description: 'The priority for the Gotify service.' }), t.Null()]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export const TransportGotifyJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    gotifyApiUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/url' },
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
      }),
      t.Null(),
    ]),
    gotifyAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    gotifyPriority: t.Optional(
      t.Union([t.String({ description: 'The priority for the Gotify service.' }), t.Null()]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export const TransportHelpScoutGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutCustomerEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester customer email address for the HelpScout service.',
      }),
      t.Null(),
    ]),
    helpScoutMailboxId: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutOauthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export const TransportHelpScoutPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutCustomerEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester customer email address for the HelpScout service.',
      }),
      t.Null(),
    ]),
    helpScoutMailboxId: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutOauthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export const TransportHelpScoutPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutCustomerEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester customer email address for the HelpScout service.',
      }),
      t.Null(),
    ]),
    helpScoutMailboxId: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutOauthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export const TransportHelpScoutJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutCustomerEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester customer email address for the HelpScout service.',
      }),
      t.Null(),
    ]),
    helpScoutMailboxId: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutOauthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export const TransportHelpScoutJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutCustomerEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester customer email address for the HelpScout service.',
      }),
      t.Null(),
    ]),
    helpScoutMailboxId: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutOauthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export const TransportHelpScoutJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutCustomerEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The requester customer email address for the HelpScout service.',
      }),
      t.Null(),
    ]),
    helpScoutMailboxId: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        t.Null(),
      ]),
    ),
    helpScoutOauthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export const TransportInfobipGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    infobipAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    infobipFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      t.Null(),
    ]),
    infobipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export const TransportInfobipPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    infobipAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    infobipFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      t.Null(),
    ]),
    infobipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export const TransportInfobipPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    infobipAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    infobipFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      t.Null(),
    ]),
    infobipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export const TransportInfobipJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    infobipAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    infobipFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      t.Null(),
    ]),
    infobipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export const TransportInfobipJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    infobipAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    infobipFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      t.Null(),
    ]),
    infobipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export const TransportInfobipJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    infobipAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    infobipFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      t.Null(),
    ]),
    infobipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export const TransportIqsmsGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    iqsmsFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export const TransportIqsmsPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    iqsmsFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export const TransportIqsmsPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    iqsmsFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export const TransportIqsmsJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    iqsmsFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export const TransportIqsmsJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    iqsmsFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export const TransportIqsmsJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    iqsmsFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      t.Null(),
    ]),
    iqsmsPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export const TransportKazInfoTehGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    kazInfoTehFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    kazInfoTehPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    kazInfoTehUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export const TransportKazInfoTehPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    kazInfoTehFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    kazInfoTehPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    kazInfoTehUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export const TransportKazInfoTehPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    kazInfoTehFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    kazInfoTehPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    kazInfoTehUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export const TransportKazInfoTehJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    kazInfoTehFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    kazInfoTehPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    kazInfoTehUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export const TransportKazInfoTehJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    kazInfoTehFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    kazInfoTehPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    kazInfoTehUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export const TransportKazInfoTehJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    kazInfoTehFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    kazInfoTehPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    kazInfoTehUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export const TransportLightSmsGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    lightSmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      t.Null(),
    ]),
    lightSmsPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      t.Null(),
    ]),
    lightSmsToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export const TransportLightSmsPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    lightSmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      t.Null(),
    ]),
    lightSmsPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      t.Null(),
    ]),
    lightSmsToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export const TransportLightSmsPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    lightSmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      t.Null(),
    ]),
    lightSmsPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      t.Null(),
    ]),
    lightSmsToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export const TransportLightSmsJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    lightSmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      t.Null(),
    ]),
    lightSmsPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      t.Null(),
    ]),
    lightSmsToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export const TransportLightSmsJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    lightSmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      t.Null(),
    ]),
    lightSmsPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      t.Null(),
    ]),
    lightSmsToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export const TransportLightSmsJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    lightSmsLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      t.Null(),
    ]),
    lightSmsPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      t.Null(),
    ]),
    lightSmsToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export const TransportLineNotifyGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    lineNotifyAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    lineNotifyStickerId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export const TransportLineNotifyPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    lineNotifyAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    lineNotifyStickerId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export const TransportLineNotifyPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    lineNotifyAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    lineNotifyStickerId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export const TransportLineNotifyJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    lineNotifyAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    lineNotifyStickerId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export const TransportLineNotifyJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    lineNotifyAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    lineNotifyStickerId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export const TransportLineNotifyJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    lineNotifyAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    lineNotifyStickerId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: t.Optional(
      t.Union([
        t.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export const TransportLinkedInGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    linkedInToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    linkedInUserId: t.Union([
      t.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export const TransportLinkedInPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    linkedInToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    linkedInUserId: t.Union([
      t.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export const TransportLinkedInPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    linkedInToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    linkedInUserId: t.Union([
      t.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export const TransportLinkedInJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    linkedInToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    linkedInUserId: t.Union([
      t.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export const TransportLinkedInJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    linkedInToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    linkedInUserId: t.Union([
      t.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export const TransportLinkedInJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    linkedInToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    linkedInUserId: t.Union([
      t.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export const TransportMailjetGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mailjetFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      t.Null(),
    ]),
    mailjetToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export const TransportMailjetPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mailjetFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      t.Null(),
    ]),
    mailjetToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export const TransportMailjetPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mailjetFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      t.Null(),
    ]),
    mailjetToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export const TransportMailjetJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mailjetFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      t.Null(),
    ]),
    mailjetToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export const TransportMailjetJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mailjetFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      t.Null(),
    ]),
    mailjetToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export const TransportMailjetJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mailjetFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      t.Null(),
    ]),
    mailjetToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export const TransportMastodonGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mastodonAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mastodonHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export const TransportMastodonPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mastodonAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mastodonHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export const TransportMastodonPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mastodonAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mastodonHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export const TransportMastodonJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mastodonAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mastodonHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export const TransportMastodonJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mastodonAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mastodonHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export const TransportMastodonJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mastodonAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mastodonHost: t.Union([
      t.String({
        format: 'hostname',
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export const TransportMattermostGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mattermostAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mattermostChannel: t.Union([
      t.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      t.Null(),
    ]),
    mattermostHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      t.Null(),
    ]),
    mattermostPath: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional path for the Mattermost service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export const TransportMattermostPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mattermostAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mattermostChannel: t.Union([
      t.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      t.Null(),
    ]),
    mattermostHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      t.Null(),
    ]),
    mattermostPath: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional path for the Mattermost service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export const TransportMattermostPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mattermostAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mattermostChannel: t.Union([
      t.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      t.Null(),
    ]),
    mattermostHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      t.Null(),
    ]),
    mattermostPath: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional path for the Mattermost service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export const TransportMattermostJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mattermostAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mattermostChannel: t.Union([
      t.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      t.Null(),
    ]),
    mattermostHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      t.Null(),
    ]),
    mattermostPath: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional path for the Mattermost service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export const TransportMattermostJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mattermostAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mattermostChannel: t.Union([
      t.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      t.Null(),
    ]),
    mattermostHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      t.Null(),
    ]),
    mattermostPath: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional path for the Mattermost service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export const TransportMattermostJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mattermostAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mattermostChannel: t.Union([
      t.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      t.Null(),
    ]),
    mattermostHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      t.Null(),
    ]),
    mattermostPath: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional path for the Mattermost service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export const TransportMercureGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mercureHubJwtToken: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mercureHubUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/url' },
          description: 'The URL for the hub for the Mercure service.',
        }),
        t.Null(),
      ]),
    ),
    mercureTopic: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export const TransportMercurePostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mercureHubJwtToken: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mercureHubUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/url' },
          description: 'The URL for the hub for the Mercure service.',
        }),
        t.Null(),
      ]),
    ),
    mercureTopic: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export const TransportMercurePutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mercureHubJwtToken: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mercureHubUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/url' },
          description: 'The URL for the hub for the Mercure service.',
        }),
        t.Null(),
      ]),
    ),
    mercureTopic: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export const TransportMercureJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mercureHubJwtToken: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mercureHubUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/url' },
          description: 'The URL for the hub for the Mercure service.',
        }),
        t.Null(),
      ]),
    ),
    mercureTopic: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export const TransportMercureJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mercureHubJwtToken: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mercureHubUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/url' },
          description: 'The URL for the hub for the Mercure service.',
        }),
        t.Null(),
      ]),
    ),
    mercureTopic: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export const TransportMercureJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mercureHubJwtToken: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mercureHubUrl: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/url' },
          description: 'The URL for the hub for the Mercure service.',
        }),
        t.Null(),
      ]),
    ),
    mercureTopic: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export const TransportMessageBirdGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    messageBirdFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      t.Null(),
    ]),
    messageBirdToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export const TransportMessageBirdPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    messageBirdFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      t.Null(),
    ]),
    messageBirdToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export const TransportMessageBirdPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    messageBirdFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      t.Null(),
    ]),
    messageBirdToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export const TransportMessageBirdJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    messageBirdFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      t.Null(),
    ]),
    messageBirdToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export const TransportMessageBirdJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    messageBirdFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      t.Null(),
    ]),
    messageBirdToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export const TransportMessageBirdJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    messageBirdFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      t.Null(),
    ]),
    messageBirdToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export const TransportMessageMediaGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    messageMediaApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      t.Null(),
    ]),
    messageMediaApiSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    messageMediaFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export const TransportMessageMediaPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    messageMediaApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      t.Null(),
    ]),
    messageMediaApiSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    messageMediaFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export const TransportMessageMediaPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    messageMediaApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      t.Null(),
    ]),
    messageMediaApiSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    messageMediaFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export const TransportMessageMediaJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    messageMediaApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      t.Null(),
    ]),
    messageMediaApiSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    messageMediaFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export const TransportMessageMediaJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    messageMediaApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      t.Null(),
    ]),
    messageMediaApiSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    messageMediaFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export const TransportMessageMediaJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    messageMediaApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      t.Null(),
    ]),
    messageMediaApiSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    messageMediaFrom: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export const TransportMicrosoftTeamsGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    microsoftTeamsPath: t.Union([
      t.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export const TransportMicrosoftTeamsPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    microsoftTeamsPath: t.Union([
      t.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export const TransportMicrosoftTeamsPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    microsoftTeamsPath: t.Union([
      t.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export const TransportMicrosoftTeamsJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    microsoftTeamsPath: t.Union([
      t.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export const TransportMicrosoftTeamsJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    microsoftTeamsPath: t.Union([
      t.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export const TransportMicrosoftTeamsJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    microsoftTeamsPath: t.Union([
      t.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export const TransportMobytGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mobytAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mobytFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      t.Null(),
    ]),
    mobytTypeQuality: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      t.Null(),
    ]),
    mobytUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export const TransportMobytPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mobytAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mobytFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      t.Null(),
    ]),
    mobytTypeQuality: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      t.Null(),
    ]),
    mobytUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export const TransportMobytPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mobytAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mobytFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      t.Null(),
    ]),
    mobytTypeQuality: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      t.Null(),
    ]),
    mobytUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export const TransportMobytJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mobytAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mobytFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      t.Null(),
    ]),
    mobytTypeQuality: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      t.Null(),
    ]),
    mobytUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export const TransportMobytJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mobytAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mobytFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      t.Null(),
    ]),
    mobytTypeQuality: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      t.Null(),
    ]),
    mobytUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export const TransportMobytJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    mobytAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    mobytFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      t.Null(),
    ]),
    mobytTypeQuality: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      t.Null(),
    ]),
    mobytUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export const TransportOctopushGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    octopushApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    octopushFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      t.Null(),
    ]),
    octopushType: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      t.Null(),
    ]),
    octopushUserLogin: t.Union([
      t.String({ maxLength: 255, description: 'The user login (email) for the Octopush service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export const TransportOctopushPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    octopushApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    octopushFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      t.Null(),
    ]),
    octopushType: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      t.Null(),
    ]),
    octopushUserLogin: t.Union([
      t.String({ maxLength: 255, description: 'The user login (email) for the Octopush service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export const TransportOctopushPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    octopushApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    octopushFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      t.Null(),
    ]),
    octopushType: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      t.Null(),
    ]),
    octopushUserLogin: t.Union([
      t.String({ maxLength: 255, description: 'The user login (email) for the Octopush service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export const TransportOctopushJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    octopushApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    octopushFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      t.Null(),
    ]),
    octopushType: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      t.Null(),
    ]),
    octopushUserLogin: t.Union([
      t.String({ maxLength: 255, description: 'The user login (email) for the Octopush service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export const TransportOctopushJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    octopushApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    octopushFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      t.Null(),
    ]),
    octopushType: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      t.Null(),
    ]),
    octopushUserLogin: t.Union([
      t.String({ maxLength: 255, description: 'The user login (email) for the Octopush service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export const TransportOctopushJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    octopushApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    octopushFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      t.Null(),
    ]),
    octopushType: t.Union([
      t.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      t.Null(),
    ]),
    octopushUserLogin: t.Union([
      t.String({ maxLength: 255, description: 'The user login (email) for the Octopush service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export const TransportOneSignalGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    oneSignalApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    oneSignalAppId: t.Union([
      t.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      t.Null(),
    ]),
    oneSignalDefaultRecipientId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export const TransportOneSignalPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    oneSignalApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    oneSignalAppId: t.Union([
      t.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      t.Null(),
    ]),
    oneSignalDefaultRecipientId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export const TransportOneSignalPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    oneSignalApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    oneSignalAppId: t.Union([
      t.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      t.Null(),
    ]),
    oneSignalDefaultRecipientId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export const TransportOneSignalJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    oneSignalApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    oneSignalAppId: t.Union([
      t.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      t.Null(),
    ]),
    oneSignalDefaultRecipientId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export const TransportOneSignalJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    oneSignalApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    oneSignalAppId: t.Union([
      t.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      t.Null(),
    ]),
    oneSignalDefaultRecipientId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export const TransportOneSignalJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    oneSignalApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    oneSignalAppId: t.Union([
      t.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      t.Null(),
    ]),
    oneSignalDefaultRecipientId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export const TransportOpsgenieGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    opsgenieAlias: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    opsgenieEntity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieNote: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgeniePriority: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieUser: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export const TransportOpsgeniePostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    opsgenieAlias: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    opsgenieEntity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieNote: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgeniePriority: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieUser: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export const TransportOpsgeniePutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    opsgenieAlias: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    opsgenieEntity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieNote: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgeniePriority: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieUser: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export const TransportOpsgenieJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    opsgenieAlias: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    opsgenieEntity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieNote: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgeniePriority: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieUser: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export const TransportOpsgenieJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    opsgenieAlias: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    opsgenieEntity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieNote: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgeniePriority: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieUser: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export const TransportOpsgenieJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    opsgenieAlias: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    opsgenieEntity: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieNote: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgeniePriority: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    opsgenieUser: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export const TransportOrangeSmsGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    orangeSmsClientId: t.Union([
      t.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      t.Null(),
    ]),
    orangeSmsClientSecret: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    orangeSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      t.Null(),
    ]),
    orangeSmsSenderName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export const TransportOrangeSmsPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    orangeSmsClientId: t.Union([
      t.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      t.Null(),
    ]),
    orangeSmsClientSecret: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    orangeSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      t.Null(),
    ]),
    orangeSmsSenderName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export const TransportOrangeSmsPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    orangeSmsClientId: t.Union([
      t.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      t.Null(),
    ]),
    orangeSmsClientSecret: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    orangeSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      t.Null(),
    ]),
    orangeSmsSenderName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export const TransportOrangeSmsJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    orangeSmsClientId: t.Union([
      t.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      t.Null(),
    ]),
    orangeSmsClientSecret: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    orangeSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      t.Null(),
    ]),
    orangeSmsSenderName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export const TransportOrangeSmsJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    orangeSmsClientId: t.Union([
      t.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      t.Null(),
    ]),
    orangeSmsClientSecret: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    orangeSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      t.Null(),
    ]),
    orangeSmsSenderName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export const TransportOrangeSmsJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    orangeSmsClientId: t.Union([
      t.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      t.Null(),
    ]),
    orangeSmsClientSecret: t.Union([
      t.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    orangeSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      t.Null(),
    ]),
    orangeSmsSenderName: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export const TransportOvhCloudGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    ovhCloudApplicationKey: t.Union([
      t.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudApplicationSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ovhCloudConsumerKey: t.Union([
      t.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudSender: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the OVHcloud service.' }),
        t.Null(),
      ]),
    ),
    ovhCloudServiceName: t.Union([
      t.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export const TransportOvhCloudPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    ovhCloudApplicationKey: t.Union([
      t.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudApplicationSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ovhCloudConsumerKey: t.Union([
      t.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudSender: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the OVHcloud service.' }),
        t.Null(),
      ]),
    ),
    ovhCloudServiceName: t.Union([
      t.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export const TransportOvhCloudPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    ovhCloudApplicationKey: t.Union([
      t.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudApplicationSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ovhCloudConsumerKey: t.Union([
      t.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudSender: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the OVHcloud service.' }),
        t.Null(),
      ]),
    ),
    ovhCloudServiceName: t.Union([
      t.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export const TransportOvhCloudJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    ovhCloudApplicationKey: t.Union([
      t.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudApplicationSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ovhCloudConsumerKey: t.Union([
      t.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudSender: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the OVHcloud service.' }),
        t.Null(),
      ]),
    ),
    ovhCloudServiceName: t.Union([
      t.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export const TransportOvhCloudJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    ovhCloudApplicationKey: t.Union([
      t.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudApplicationSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ovhCloudConsumerKey: t.Union([
      t.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudSender: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the OVHcloud service.' }),
        t.Null(),
      ]),
    ),
    ovhCloudServiceName: t.Union([
      t.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export const TransportOvhCloudJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    ovhCloudApplicationKey: t.Union([
      t.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudApplicationSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ovhCloudConsumerKey: t.Union([
      t.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      t.Null(),
    ]),
    ovhCloudSender: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the OVHcloud service.' }),
        t.Null(),
      ]),
    ),
    ovhCloudServiceName: t.Union([
      t.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export const TransportPagerDutyGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    pagerDutyApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerDutyDedupKey: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyEventAction: t.Union([
      t.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      t.Null(),
    ]),
    pagerDutyPayloadClass: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload class for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload group for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSource: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload source for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyRoutingKey: t.Union([
      t.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export const TransportPagerDutyPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerDutyDedupKey: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyEventAction: t.Union([
      t.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      t.Null(),
    ]),
    pagerDutyPayloadClass: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload class for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload group for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSource: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload source for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyRoutingKey: t.Union([
      t.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export const TransportPagerDutyPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerDutyDedupKey: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyEventAction: t.Union([
      t.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      t.Null(),
    ]),
    pagerDutyPayloadClass: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload class for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload group for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSource: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload source for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyRoutingKey: t.Union([
      t.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export const TransportPagerDutyJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    pagerDutyApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerDutyDedupKey: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyEventAction: t.Union([
      t.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      t.Null(),
    ]),
    pagerDutyPayloadClass: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload class for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload group for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSource: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload source for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyRoutingKey: t.Union([
      t.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export const TransportPagerDutyJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerDutyDedupKey: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyEventAction: t.Union([
      t.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      t.Null(),
    ]),
    pagerDutyPayloadClass: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload class for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload group for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSource: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload source for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyRoutingKey: t.Union([
      t.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export const TransportPagerDutyJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerDutyDedupKey: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyEventAction: t.Union([
      t.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      t.Null(),
    ]),
    pagerDutyPayloadClass: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload class for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload group for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        t.Null(),
      ]),
    ),
    pagerDutyPayloadSource: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The payload source for the Pager Duty service.' }),
        t.Null(),
      ]),
    ),
    pagerDutyRoutingKey: t.Union([
      t.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export const TransportPagerTreeGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    pagerTreeAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerTreeAccountUserId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeRouterId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeTeamId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeUrgency: t.Union([
      t.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export const TransportPagerTreePostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerTreeAccountUserId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeRouterId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeTeamId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeUrgency: t.Union([
      t.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export const TransportPagerTreePutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerTreeAccountUserId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeRouterId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeTeamId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeUrgency: t.Union([
      t.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export const TransportPagerTreeJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    pagerTreeAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerTreeAccountUserId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeRouterId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeTeamId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeUrgency: t.Union([
      t.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export const TransportPagerTreeJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerTreeAccountUserId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeRouterId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeTeamId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeUrgency: t.Union([
      t.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      t.Null(),
    ]),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export const TransportPagerTreeJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pagerTreeAccountUserId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeRouterId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeTeamId: t.Optional(
      t.Union([
        t.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        t.Null(),
      ]),
    ),
    pagerTreeUrgency: t.Union([
      t.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export const TransportPlivoGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    plivoAuthId: t.Union([
      t.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      t.Null(),
    ]),
    plivoAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    plivoFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      t.Null(),
    ]),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export const TransportPlivoPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    plivoAuthId: t.Union([
      t.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      t.Null(),
    ]),
    plivoAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    plivoFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export const TransportPlivoPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    plivoAuthId: t.Union([
      t.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      t.Null(),
    ]),
    plivoAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    plivoFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export const TransportPlivoJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    plivoAuthId: t.Union([
      t.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      t.Null(),
    ]),
    plivoAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    plivoFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      t.Null(),
    ]),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export const TransportPlivoJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    plivoAuthId: t.Union([
      t.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      t.Null(),
    ]),
    plivoAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    plivoFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export const TransportPlivoJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    plivoAuthId: t.Union([
      t.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      t.Null(),
    ]),
    plivoAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    plivoFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export const TransportPushbulletGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushbulletAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushbulletEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description: 'The recipient email for the Pushbullet service.',
        }),
        t.Null(),
      ]),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export const TransportPushbulletPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushbulletAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushbulletEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description: 'The recipient email for the Pushbullet service.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export const TransportPushbulletPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pushbulletAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushbulletEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description: 'The recipient email for the Pushbullet service.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export const TransportPushbulletJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushbulletAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushbulletEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description: 'The recipient email for the Pushbullet service.',
        }),
        t.Null(),
      ]),
    ),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export const TransportPushbulletJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushbulletAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushbulletEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description: 'The recipient email for the Pushbullet service.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export const TransportPushbulletJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pushbulletAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushbulletEmail: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          maxLength: 255,
          externalDocs: { url: 'https://schema.org/email' },
          description: 'The recipient email for the Pushbullet service.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export const TransportPushoverGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushoverAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushoverUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      t.Null(),
    ]),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export const TransportPushoverPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushoverAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushoverUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export const TransportPushoverPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pushoverAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushoverUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export const TransportPushoverJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushoverAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushoverUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      t.Null(),
    ]),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export const TransportPushoverJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushoverAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushoverUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export const TransportPushoverJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pushoverAppToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushoverUserKey: t.Union([
      t.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export const TransportPushyGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushyApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushyTo: t.Union([
      t.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      t.Null(),
    ]),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export const TransportPushyPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushyApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushyTo: t.Union([
      t.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export const TransportPushyPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pushyApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushyTo: t.Union([
      t.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export const TransportPushyJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushyApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushyTo: t.Union([
      t.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      t.Null(),
    ]),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export const TransportPushyJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushyApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushyTo: t.Union([
      t.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export const TransportPushyJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    pushyApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    pushyTo: t.Union([
      t.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export const TransportRingCentralGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    ringCentralApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ringCentralFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Ring Central service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export const TransportRingCentralPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    ringCentralApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ringCentralFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Ring Central service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export const TransportRingCentralPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    ringCentralApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ringCentralFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Ring Central service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export const TransportRingCentralJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    ringCentralApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ringCentralFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Ring Central service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export const TransportRingCentralJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    ringCentralApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ringCentralFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Ring Central service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export const TransportRingCentralJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    ringCentralApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    ringCentralFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Ring Central service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export const TransportRocketChatGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    rocketChatChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      t.Null(),
    ]),
    rocketChatToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export const TransportRocketChatPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    rocketChatChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      t.Null(),
    ]),
    rocketChatToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export const TransportRocketChatPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    rocketChatChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      t.Null(),
    ]),
    rocketChatToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export const TransportRocketChatJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    rocketChatChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      t.Null(),
    ]),
    rocketChatToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export const TransportRocketChatJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    rocketChatChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      t.Null(),
    ]),
    rocketChatToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export const TransportRocketChatJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    rocketChatChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      t.Null(),
    ]),
    rocketChatToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export const TransportSendberryGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    sendberryAuthKey: t.Union([
      t.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      t.Null(),
    ]),
    sendberryFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      t.Null(),
    ]),
    sendberryPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendberryUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export const TransportSendberryPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sendberryAuthKey: t.Union([
      t.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      t.Null(),
    ]),
    sendberryFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      t.Null(),
    ]),
    sendberryPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendberryUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export const TransportSendberryPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    sendberryAuthKey: t.Union([
      t.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      t.Null(),
    ]),
    sendberryFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      t.Null(),
    ]),
    sendberryPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendberryUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export const TransportSendberryJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    sendberryAuthKey: t.Union([
      t.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      t.Null(),
    ]),
    sendberryFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      t.Null(),
    ]),
    sendberryPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendberryUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export const TransportSendberryJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sendberryAuthKey: t.Union([
      t.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      t.Null(),
    ]),
    sendberryFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      t.Null(),
    ]),
    sendberryPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendberryUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export const TransportSendberryJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    sendberryAuthKey: t.Union([
      t.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      t.Null(),
    ]),
    sendberryFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      t.Null(),
    ]),
    sendberryPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendberryUsername: t.Union([
      t.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export const TransportSendinblueGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    sendinblueApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendinblueSenderPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export const TransportSendinbluePostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sendinblueApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendinblueSenderPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export const TransportSendinbluePutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    sendinblueApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendinblueSenderPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export const TransportSendinblueJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    sendinblueApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendinblueSenderPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export const TransportSendinblueJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sendinblueApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendinblueSenderPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export const TransportSendinblueJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    sendinblueApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sendinblueSenderPhone: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export const TransportSimpleTextinGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    simpleTextinApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    simpleTextinFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the SimpleTextin service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export const TransportSimpleTextinPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    simpleTextinApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    simpleTextinFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the SimpleTextin service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export const TransportSimpleTextinPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    simpleTextinApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    simpleTextinFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the SimpleTextin service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export const TransportSimpleTextinJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    simpleTextinApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    simpleTextinFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the SimpleTextin service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export const TransportSimpleTextinJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    simpleTextinApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    simpleTextinFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the SimpleTextin service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export const TransportSimpleTextinJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    simpleTextinApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    simpleTextinFrom: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The from value for the SimpleTextin service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export const TransportSinchGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    sinchAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sinchFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      t.Null(),
    ]),
    sinchServicePlanId: t.Union([
      t.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export const TransportSinchPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sinchAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sinchFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      t.Null(),
    ]),
    sinchServicePlanId: t.Union([
      t.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export const TransportSinchPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    sinchAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sinchFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      t.Null(),
    ]),
    sinchServicePlanId: t.Union([
      t.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export const TransportSinchJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    sinchAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sinchFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      t.Null(),
    ]),
    sinchServicePlanId: t.Union([
      t.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export const TransportSinchJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sinchAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sinchFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      t.Null(),
    ]),
    sinchServicePlanId: t.Union([
      t.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export const TransportSinchJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    sinchAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sinchFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      t.Null(),
    ]),
    sinchServicePlanId: t.Union([
      t.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export const TransportSlackGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    slackChannel: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      t.Null(),
    ]),
    slackToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export const TransportSlackPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    slackChannel: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      t.Null(),
    ]),
    slackToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export const TransportSlackPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    slackChannel: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      t.Null(),
    ]),
    slackToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export const TransportSlackJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    slackChannel: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      t.Null(),
    ]),
    slackToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export const TransportSlackJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    slackChannel: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      t.Null(),
    ]),
    slackToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export const TransportSlackJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    slackChannel: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      t.Null(),
    ]),
    slackToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export const TransportSms77GetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    sms77ApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sms77From: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export const TransportSms77PostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sms77ApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sms77From: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export const TransportSms77PutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    sms77ApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sms77From: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export const TransportSms77JsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    sms77ApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sms77From: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export const TransportSms77JsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sms77ApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sms77From: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export const TransportSms77JsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    sms77ApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    sms77From: t.Optional(
      t.Union([
        t.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export const TransportSmsBiurasGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    smsBiurasApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsBiurasFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    smsBiurasUid: t.Union([
      t.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export const TransportSmsBiurasPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsBiurasApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsBiurasFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    smsBiurasUid: t.Union([
      t.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export const TransportSmsBiurasPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    smsBiurasApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsBiurasFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    smsBiurasUid: t.Union([
      t.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export const TransportSmsBiurasJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    smsBiurasApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsBiurasFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    smsBiurasUid: t.Union([
      t.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export const TransportSmsBiurasJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsBiurasApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsBiurasFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    smsBiurasUid: t.Union([
      t.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export const TransportSmsBiurasJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    smsBiurasApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsBiurasFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    smsBiurasUid: t.Union([
      t.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export const TransportSmsFactorGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    smsFactorPushType: t.Union([
      t.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorSender: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export const TransportSmsFactorPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsFactorPushType: t.Union([
      t.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorSender: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export const TransportSmsFactorPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    smsFactorPushType: t.Union([
      t.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorSender: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export const TransportSmsFactorJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    smsFactorPushType: t.Union([
      t.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorSender: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export const TransportSmsFactorJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsFactorPushType: t.Union([
      t.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorSender: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export const TransportSmsFactorJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    smsFactorPushType: t.Union([
      t.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorSender: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      t.Null(),
    ]),
    smsFactorToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export const TransportSmsapiGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    smsapiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      t.Null(),
    ]),
    smsapiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export const TransportSmsapiPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsapiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      t.Null(),
    ]),
    smsapiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export const TransportSmsapiPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    smsapiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      t.Null(),
    ]),
    smsapiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export const TransportSmsapiJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    smsapiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      t.Null(),
    ]),
    smsapiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export const TransportSmsapiJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsapiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      t.Null(),
    ]),
    smsapiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export const TransportSmsapiJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    smsapiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      t.Null(),
    ]),
    smsapiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export const TransportSmscGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    smscFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      t.Null(),
    ]),
    smscLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      t.Null(),
    ]),
    smscPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export const TransportSmscPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smscFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      t.Null(),
    ]),
    smscLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      t.Null(),
    ]),
    smscPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export const TransportSmscPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    smscFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      t.Null(),
    ]),
    smscLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      t.Null(),
    ]),
    smscPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export const TransportSmscJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    smscFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      t.Null(),
    ]),
    smscLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      t.Null(),
    ]),
    smscPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export const TransportSmscJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smscFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      t.Null(),
    ]),
    smscLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      t.Null(),
    ]),
    smscPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export const TransportSmscJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    smscFrom: t.Union([
      t.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      t.Null(),
    ]),
    smscLogin: t.Union([
      t.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      t.Null(),
    ]),
    smscPassword: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export const TransportSmsmodeGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    smsmodeApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsmodeFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export const TransportSmsmodePostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsmodeApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsmodeFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export const TransportSmsmodePutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    smsmodeApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsmodeFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export const TransportSmsmodeJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    smsmodeApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsmodeFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export const TransportSmsmodeJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsmodeApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsmodeFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export const TransportSmsmodeJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    smsmodeApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    smsmodeFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export const TransportSpotHitGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    spotHitFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      t.Null(),
    ]),
    spotHitToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export const TransportSpotHitPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    spotHitFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      t.Null(),
    ]),
    spotHitToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export const TransportSpotHitPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    spotHitFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      t.Null(),
    ]),
    spotHitToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export const TransportSpotHitJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    spotHitFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      t.Null(),
    ]),
    spotHitToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export const TransportSpotHitJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    spotHitFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      t.Null(),
    ]),
    spotHitToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export const TransportSpotHitJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    spotHitFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      t.Null(),
    ]),
    spotHitToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export const TransportTelegramGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    telegramChatId: t.Union([
      t.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      t.Null(),
    ]),
    telegramToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export const TransportTelegramPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    telegramChatId: t.Union([
      t.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      t.Null(),
    ]),
    telegramToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export const TransportTelegramPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    telegramChatId: t.Union([
      t.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      t.Null(),
    ]),
    telegramToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export const TransportTelegramJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    telegramChatId: t.Union([
      t.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      t.Null(),
    ]),
    telegramToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export const TransportTelegramJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    telegramChatId: t.Union([
      t.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      t.Null(),
    ]),
    telegramToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export const TransportTelegramJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    telegramChatId: t.Union([
      t.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      t.Null(),
    ]),
    telegramToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export const TransportTelnyxGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    telnyxApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    telnyxFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      t.Null(),
    ]),
    telnyxMessagingProfileId: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export const TransportTelnyxPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    telnyxApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    telnyxFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      t.Null(),
    ]),
    telnyxMessagingProfileId: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export const TransportTelnyxPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    telnyxApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    telnyxFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      t.Null(),
    ]),
    telnyxMessagingProfileId: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export const TransportTelnyxJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    telnyxApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    telnyxFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      t.Null(),
    ]),
    telnyxMessagingProfileId: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export const TransportTelnyxJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    telnyxApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    telnyxFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      t.Null(),
    ]),
    telnyxMessagingProfileId: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export const TransportTelnyxJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    telnyxApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    telnyxFrom: t.Union([
      t.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      t.Null(),
    ]),
    telnyxMessagingProfileId: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export const TransportTermiiGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    termiiApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    termiiChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      t.Null(),
    ]),
    termiiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export const TransportTermiiPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    termiiApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    termiiChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      t.Null(),
    ]),
    termiiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export const TransportTermiiPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    termiiApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    termiiChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      t.Null(),
    ]),
    termiiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export const TransportTermiiJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    termiiApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    termiiChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      t.Null(),
    ]),
    termiiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export const TransportTermiiJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    termiiApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    termiiChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      t.Null(),
    ]),
    termiiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export const TransportTermiiJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    termiiApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    termiiChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      t.Null(),
    ]),
    termiiFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      t.Null(),
    ]),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export const TransportTrelloGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    trelloApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      t.Null(),
    ]),
    trelloApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    trelloListId: t.Union([
      t.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export const TransportTrelloPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    trelloApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      t.Null(),
    ]),
    trelloApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    trelloListId: t.Union([
      t.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export const TransportTrelloPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    trelloApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      t.Null(),
    ]),
    trelloApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    trelloListId: t.Union([
      t.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export const TransportTrelloJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    trelloApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      t.Null(),
    ]),
    trelloApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    trelloListId: t.Union([
      t.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export const TransportTrelloJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    trelloApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      t.Null(),
    ]),
    trelloApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    trelloListId: t.Union([
      t.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export const TransportTrelloJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    trelloApiKey: t.Union([
      t.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      t.Null(),
    ]),
    trelloApiToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    trelloListId: t.Union([
      t.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export const TransportTurboSmsGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    turboSmsAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    turboSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export const TransportTurboSmsPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    turboSmsAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    turboSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export const TransportTurboSmsPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    turboSmsAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    turboSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export const TransportTurboSmsJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    turboSmsAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    turboSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export const TransportTurboSmsJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    turboSmsAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    turboSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export const TransportTurboSmsJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    turboSmsAuthToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
    turboSmsFrom: t.Union([
      t.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export const TransportTwilioGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twilioFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      t.Null(),
    ]),
    twilioSid: t.Union([
      t.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      t.Null(),
    ]),
    twilioToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export const TransportTwilioPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twilioFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      t.Null(),
    ]),
    twilioSid: t.Union([
      t.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      t.Null(),
    ]),
    twilioToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export const TransportTwilioPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twilioFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      t.Null(),
    ]),
    twilioSid: t.Union([
      t.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      t.Null(),
    ]),
    twilioToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export const TransportTwilioJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twilioFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      t.Null(),
    ]),
    twilioSid: t.Union([
      t.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      t.Null(),
    ]),
    twilioToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export const TransportTwilioJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twilioFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      t.Null(),
    ]),
    twilioSid: t.Union([
      t.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      t.Null(),
    ]),
    twilioToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export const TransportTwilioJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twilioFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      t.Null(),
    ]),
    twilioSid: t.Union([
      t.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      t.Null(),
    ]),
    twilioToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export const TransportTwitterGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twitterAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export const TransportTwitterPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twitterAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export const TransportTwitterPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twitterAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export const TransportTwitterJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twitterAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export const TransportTwitterJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twitterAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export const TransportTwitterJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    twitterAccessToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export const TransportVonageGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    vonageFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      t.Null(),
    ]),
    vonageKey: t.Union([
      t.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      t.Null(),
    ]),
    vonageSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export const TransportVonagePostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    vonageFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      t.Null(),
    ]),
    vonageKey: t.Union([
      t.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      t.Null(),
    ]),
    vonageSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export const TransportVonagePutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    vonageFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      t.Null(),
    ]),
    vonageKey: t.Union([
      t.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      t.Null(),
    ]),
    vonageSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export const TransportVonageJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    vonageFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      t.Null(),
    ]),
    vonageKey: t.Union([
      t.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      t.Null(),
    ]),
    vonageSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export const TransportVonageJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    vonageFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      t.Null(),
    ]),
    vonageKey: t.Union([
      t.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      t.Null(),
    ]),
    vonageSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export const TransportVonageJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    vonageFrom: t.Union([
      t.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      t.Null(),
    ]),
    vonageKey: t.Union([
      t.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      t.Null(),
    ]),
    vonageSecret: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export const TransportWebhookGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    httpMethodCode: t.String({ description: 'The HTTP request method that must be used.' }),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mustBeEncryptedValue: t.Optional(
      t.Union([
        t.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    webhookHeaders: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        t.Null(),
      ]),
    ),
    webhookUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1000,
        externalDocs: { url: 'https://schema.org/url' },
        description: 'The URL for the Webhook service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export const TransportWebhookPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    httpMethodCode: t.String({ description: 'The HTTP request method that must be used.' }),
    mustBeEncryptedValue: t.Optional(
      t.Union([
        t.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    webhookHeaders: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        t.Null(),
      ]),
    ),
    webhookUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1000,
        externalDocs: { url: 'https://schema.org/url' },
        description: 'The URL for the Webhook service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export const TransportWebhookPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    httpMethodCode: t.String({ description: 'The HTTP request method that must be used.' }),
    mustBeEncryptedValue: t.Optional(
      t.Union([
        t.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    webhookHeaders: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        t.Null(),
      ]),
    ),
    webhookUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1000,
        externalDocs: { url: 'https://schema.org/url' },
        description: 'The URL for the Webhook service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export const TransportWebhookJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    httpMethodCode: t.String({ description: 'The HTTP request method that must be used.' }),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    mustBeEncryptedValue: t.Optional(
      t.Union([
        t.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    webhookHeaders: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        t.Null(),
      ]),
    ),
    webhookUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1000,
        externalDocs: { url: 'https://schema.org/url' },
        description: 'The URL for the Webhook service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export const TransportWebhookJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    httpMethodCode: t.String({ description: 'The HTTP request method that must be used.' }),
    mustBeEncryptedValue: t.Optional(
      t.Union([
        t.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    webhookHeaders: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        t.Null(),
      ]),
    ),
    webhookUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1000,
        externalDocs: { url: 'https://schema.org/url' },
        description: 'The URL for the Webhook service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export const TransportWebhookJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    httpMethodCode: t.String({ description: 'The HTTP request method that must be used.' }),
    mustBeEncryptedValue: t.Optional(
      t.Union([
        t.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    webhookHeaders: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        t.Null(),
      ]),
    ),
    webhookUrl: t.Union([
      t.String({
        format: 'uri',
        maxLength: 1000,
        externalDocs: { url: 'https://schema.org/url' },
        description: 'The URL for the Webhook service.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export const TransportYunpianGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    yunpianApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export const TransportYunpianPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    yunpianApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export const TransportYunpianPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    yunpianApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export const TransportYunpianJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    yunpianApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export const TransportYunpianJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    yunpianApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export const TransportYunpianJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    yunpianApiKey: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export const TransportZendeskGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zendeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The login email address for the Zendesk service.',
      }),
      t.Null(),
    ]),
    zendeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      t.Null(),
    ]),
    zendeskToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export const TransportZendeskPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zendeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The login email address for the Zendesk service.',
      }),
      t.Null(),
    ]),
    zendeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      t.Null(),
    ]),
    zendeskToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export const TransportZendeskPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zendeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The login email address for the Zendesk service.',
      }),
      t.Null(),
    ]),
    zendeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      t.Null(),
    ]),
    zendeskToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export const TransportZendeskJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zendeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The login email address for the Zendesk service.',
      }),
      t.Null(),
    ]),
    zendeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      t.Null(),
    ]),
    zendeskToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export const TransportZendeskJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zendeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The login email address for the Zendesk service.',
      }),
      t.Null(),
    ]),
    zendeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      t.Null(),
    ]),
    zendeskToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export const TransportZendeskJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zendeskEmail: t.Union([
      t.String({
        format: 'email',
        maxLength: 255,
        externalDocs: { url: 'https://schema.org/email' },
        description: 'The login email address for the Zendesk service.',
      }),
      t.Null(),
    ]),
    zendeskHost: t.Union([
      t.String({
        format: 'hostname',
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      t.Null(),
    ]),
    zendeskToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export const TransportZulipGetSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zulipChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      t.Null(),
    ]),
    zulipEmail: t.Union([
      t.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      t.Null(),
    ]),
    zulipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      t.Null(),
    ]),
    zulipToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export const TransportZulipPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zulipChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      t.Null(),
    ]),
    zulipEmail: t.Union([
      t.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      t.Null(),
    ]),
    zulipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      t.Null(),
    ]),
    zulipToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export const TransportZulipPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zulipChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      t.Null(),
    ]),
    zulipEmail: t.Union([
      t.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      t.Null(),
    ]),
    zulipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      t.Null(),
    ]),
    zulipToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export const TransportZulipJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    createdAt: t.Optional(
      t.Date({
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: t.Optional(
      t.Union([
        t.String({ description: 'The name of the person who owns this resource.' }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zulipChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      t.Null(),
    ]),
    zulipEmail: t.Union([
      t.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      t.Null(),
    ]),
    zulipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      t.Null(),
    ]),
    zulipToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export const TransportZulipJsonldPostSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    partition: t.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zulipChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      t.Null(),
    ]),
    zulipEmail: t.Union([
      t.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      t.Null(),
    ]),
    zulipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      t.Null(),
    ]),
    zulipToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export const TransportZulipJsonldPutSchema = t.Object(
  {
    dataSegmentCode: t.Optional(
      t.Union([
        t.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        t.Null(),
      ]),
    ),
    transportName: t.Union([
      t.String({ maxLength: 255, description: 'The name of the transport.' }),
      t.Null(),
    ]),
    zulipChannel: t.Union([
      t.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      t.Null(),
    ]),
    zulipEmail: t.Union([
      t.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      t.Null(),
    ]),
    zulipHost: t.Union([
      t.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      t.Null(),
    ]),
    zulipToken: t.Union([
      t.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export const UserAccountGetSchema = t.Object(
  {
    accountLevelCode: t.Optional(t.String({ description: 'The account level of the user.' })),
    creditsOveragePercentTripSwitch: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([t.String({ description: 'The email address of the user.' }), t.Null()]),
    ),
    firstName: t.Optional(t.String({ description: 'The first name of the user.' })),
    id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
        }),
        t.Null(),
      ]),
    ),
    isDelinquent: t.Optional(
      t.Boolean({ description: 'Whether the user account has overdue payments.' }),
    ),
    lastName: t.Optional(
      t.Union([t.String({ description: 'The last name of the user.' }), t.Null()]),
    ),
    timezoneCode: t.Optional(t.String({ description: 'The timezone of the user.' })),
  },
  {
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  },
)

export const UserAccountPutSchema = t.Object(
  {
    creditsOveragePercentTripSwitch: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  },
)

export const UserAccountJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    accountLevelCode: t.Optional(t.String({ description: 'The account level of the user.' })),
    creditsOveragePercentTripSwitch: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([t.String({ description: 'The email address of the user.' }), t.Null()]),
    ),
    firstName: t.Optional(t.String({ description: 'The first name of the user.' })),
    id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
        }),
        t.Null(),
      ]),
    ),
    isDelinquent: t.Optional(
      t.Boolean({ description: 'Whether the user account has overdue payments.' }),
    ),
    lastName: t.Optional(
      t.Union([t.String({ description: 'The last name of the user.' }), t.Null()]),
    ),
    timezoneCode: t.Optional(t.String({ description: 'The timezone of the user.' })),
  },
  {
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  },
)

export const UserAccountJsonldPutSchema = t.Object(
  {
    creditsOveragePercentTripSwitch: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  },
)

export const UserAccountLevelCodeGetSchema = t.Object(
  {
    codeName: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The UserAccountLevelCode resource is a set of codes that describes the different levels that can be assigned to user accounts.',
    deprecated: false,
  },
)

export const UserAccountLevelCodeJsonldGetSchema = t.Object(
  {
    '@context': t.ReadonlyOptional(
      t.Union(
        [
          t.String(),
          t.Object({ '@vocab': t.String(), hydra: t.Literal('http://www.w3.org/ns/hydra/core#') }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': t.ReadonlyOptional(t.String({ readOnly: true })),
    '@type': t.ReadonlyOptional(t.String({ readOnly: true })),
    codeName: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  {
    description:
      'The UserAccountLevelCode resource is a set of codes that describes the different levels that can be assigned to user accounts.',
    deprecated: false,
  },
)
