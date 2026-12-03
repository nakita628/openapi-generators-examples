import { Type, type Static } from 'typebox'

export const AlertLogGetSchema = Type.Object(
  {
    alertLogErrorMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'The reason why the dispatch of the alert failed.' }),
        Type.Null(),
      ]),
    ),
    alertLogMessageId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the successfully dispatched message as received from the transport that was used.',
        }),
        Type.Null(),
      ]),
    ),
    alertLogStatusCode: Type.Optional(Type.String({ description: 'The status of the alert log.' })),
    alertService: Type.Optional(
      Type.String({ description: 'The alert service that is related to this resource.' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    monitor: Type.Optional(
      Type.String({ description: 'The monitor that is related to this resource instance.' }),
    ),
    partition: Type.Optional(
      Type.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    ping: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ping that triggered this resource instance.' }),
        Type.Null(),
      ]),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    webhookResponseBody: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The response body returned by a successful request to a webhook URL. Length limited to 1,000 characters.',
        }),
        Type.Null(),
      ]),
    ),
    webhookResponseHeaders: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'The response headers returned by a successful request to a webhook URL.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AlertLog-get',
    description:
      'The AlertLog resource is a chronological record of all the alerts that have been triggered, including the status of each alert.',
    deprecated: false,
  },
)

export type AlertLogGet = Static<typeof AlertLogGetSchema>

export const AlertLogJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    alertLogErrorMessage: Type.Optional(
      Type.Union([
        Type.String({ description: 'The reason why the dispatch of the alert failed.' }),
        Type.Null(),
      ]),
    ),
    alertLogMessageId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the successfully dispatched message as received from the transport that was used.',
        }),
        Type.Null(),
      ]),
    ),
    alertLogStatusCode: Type.Optional(Type.String({ description: 'The status of the alert log.' })),
    alertService: Type.Optional(
      Type.String({ description: 'The alert service that is related to this resource.' }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    monitor: Type.Optional(
      Type.String({ description: 'The monitor that is related to this resource instance.' }),
    ),
    partition: Type.Optional(
      Type.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    ping: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ping that triggered this resource instance.' }),
        Type.Null(),
      ]),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    webhookResponseBody: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The response body returned by a successful request to a webhook URL. Length limited to 1,000 characters.',
        }),
        Type.Null(),
      ]),
    ),
    webhookResponseHeaders: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'The response headers returned by a successful request to a webhook URL.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AlertLog.jsonld-get',
    description:
      'The AlertLog resource is a chronological record of all the alerts that have been triggered, including the status of each alert.',
    deprecated: false,
  },
)

export type AlertLogJsonldGet = Static<typeof AlertLogJsonldGetSchema>

export const AlertLogStatusCodeGetSchema = Type.Object(
  { id: Type.Optional(Type.String({ readOnly: true })) },
  {
    ref: 'AlertLogStatusCode-get',
    description:
      'The AlertLogStatusCode resource is a set of codes that describes the outcomes of the dispatching of an alert.',
    deprecated: false,
  },
)

export type AlertLogStatusCodeGet = Static<typeof AlertLogStatusCodeGetSchema>

export const AlertLogStatusCodeJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'AlertLogStatusCode.jsonld-get',
    description:
      'The AlertLogStatusCode resource is a set of codes that describes the outcomes of the dispatching of an alert.',
    deprecated: false,
  },
)

export type AlertLogStatusCodeJsonldGet = Static<typeof AlertLogStatusCodeJsonldGetSchema>

export const AlertServiceGetSchema = Type.Object(
  {
    alertServiceName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    alertServiceNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    alertServiceTransportCode: Type.Union([
      Type.String({ description: 'The transport of the alert service.' }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    creditsPerTransportAlert: Type.Optional(
      Type.Integer({
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
        examples: [1],
        default: 1,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mediaObjects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    recipientEmailAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The email address where alerts will be sent.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    recipientPhoneNumber: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      Type.Null(),
    ]),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportAlerta: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAllMySms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAmazonSns: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportBandwidth: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportChatwork: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickSend: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickatell: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportContactEveryone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportDiscord: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEngagespot: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEsendex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportExpo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFirebase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFortySixElks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreeMobile: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreshdesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGatewayApi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGoogleChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportHelpScout: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportInfobip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportIqsms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportKazInfoTeh: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLightSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLineNotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLinkedIn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMailjet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMastodon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMattermost: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMercure: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageBird: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageMedia: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMicrosoftTeams: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMobyt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOctopush: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOneSignal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOpsgenie: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOrangeSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOvhCloud: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerDuty: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerTree: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPlivo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushbullet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushover: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRingCentral: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRocketChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendberry: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendinblue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSimpleTextin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSinch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSlack: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSms77: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsBiuras: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsFactor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsapi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsmode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSpotHit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelegram: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelnyx: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTermii: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTrello: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTurboSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwilio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportVonage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportWebhook: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportYunpian: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZendesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZulip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'AlertService-get',
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export type AlertServiceGet = Static<typeof AlertServiceGetSchema>

export const AlertServicePostSchema = Type.Object(
  {
    alertServiceName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    alertServiceNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    alertServiceTransportCode: Type.Union([
      Type.String({ description: 'The transport of the alert service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mediaObjects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    recipientEmailAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The email address where alerts will be sent.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    recipientPhoneNumber: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      Type.Null(),
    ]),
    transportAlerta: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAllMySms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAmazonSns: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportBandwidth: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportChatwork: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickSend: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickatell: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportContactEveryone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportDiscord: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEngagespot: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEsendex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportExpo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFirebase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFortySixElks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreeMobile: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreshdesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGatewayApi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGoogleChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportHelpScout: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportInfobip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportIqsms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportKazInfoTeh: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLightSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLineNotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLinkedIn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMailjet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMastodon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMattermost: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMercure: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageBird: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageMedia: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMicrosoftTeams: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMobyt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOctopush: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOneSignal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOpsgenie: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOrangeSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOvhCloud: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerDuty: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerTree: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPlivo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushbullet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushover: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRingCentral: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRocketChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendberry: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendinblue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSimpleTextin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSinch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSlack: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSms77: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsBiuras: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsFactor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsapi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsmode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSpotHit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelegram: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelnyx: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTermii: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTrello: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTurboSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwilio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportVonage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportWebhook: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportYunpian: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZendesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZulip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'AlertService-post',
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export type AlertServicePost = Static<typeof AlertServicePostSchema>

export const AlertServicePutSchema = Type.Object(
  {
    alertServiceName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    alertServiceNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mediaObjects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    recipientEmailAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The email address where alerts will be sent.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    recipientPhoneNumber: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      Type.Null(),
    ]),
    transportAlerta: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAllMySms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAmazonSns: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportBandwidth: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportChatwork: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickSend: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickatell: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportContactEveryone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportDiscord: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEngagespot: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEsendex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportExpo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFirebase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFortySixElks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreeMobile: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreshdesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGatewayApi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGoogleChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportHelpScout: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportInfobip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportIqsms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportKazInfoTeh: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLightSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLineNotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLinkedIn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMailjet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMastodon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMattermost: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMercure: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageBird: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageMedia: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMicrosoftTeams: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMobyt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOctopush: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOneSignal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOpsgenie: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOrangeSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOvhCloud: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerDuty: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerTree: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPlivo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushbullet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushover: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRingCentral: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRocketChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendberry: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendinblue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSimpleTextin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSinch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSlack: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSms77: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsBiuras: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsFactor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsapi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsmode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSpotHit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelegram: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelnyx: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTermii: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTrello: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTurboSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwilio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportVonage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportWebhook: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportYunpian: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZendesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZulip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'AlertService-put',
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export type AlertServicePut = Static<typeof AlertServicePutSchema>

export const AlertServiceJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    alertServiceName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    alertServiceNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    alertServiceTransportCode: Type.Union([
      Type.String({ description: 'The transport of the alert service.' }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    creditsPerTransportAlert: Type.Optional(
      Type.Integer({
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
        examples: [1],
        default: 1,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mediaObjects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    recipientEmailAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The email address where alerts will be sent.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    recipientPhoneNumber: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      Type.Null(),
    ]),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportAlerta: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAllMySms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAmazonSns: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportBandwidth: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportChatwork: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickSend: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickatell: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportContactEveryone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportDiscord: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEngagespot: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEsendex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportExpo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFirebase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFortySixElks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreeMobile: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreshdesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGatewayApi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGoogleChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportHelpScout: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportInfobip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportIqsms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportKazInfoTeh: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLightSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLineNotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLinkedIn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMailjet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMastodon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMattermost: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMercure: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageBird: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageMedia: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMicrosoftTeams: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMobyt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOctopush: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOneSignal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOpsgenie: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOrangeSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOvhCloud: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerDuty: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerTree: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPlivo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushbullet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushover: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRingCentral: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRocketChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendberry: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendinblue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSimpleTextin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSinch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSlack: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSms77: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsBiuras: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsFactor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsapi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsmode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSpotHit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelegram: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelnyx: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTermii: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTrello: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTurboSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwilio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportVonage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportWebhook: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportYunpian: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZendesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZulip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'AlertService.jsonld-get',
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export type AlertServiceJsonldGet = Static<typeof AlertServiceJsonldGetSchema>

export const AlertServiceJsonldPostSchema = Type.Object(
  {
    alertServiceName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    alertServiceNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    alertServiceTransportCode: Type.Union([
      Type.String({ description: 'The transport of the alert service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mediaObjects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    recipientEmailAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The email address where alerts will be sent.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    recipientPhoneNumber: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      Type.Null(),
    ]),
    transportAlerta: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAllMySms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAmazonSns: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportBandwidth: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportChatwork: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickSend: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickatell: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportContactEveryone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportDiscord: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEngagespot: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEsendex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportExpo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFirebase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFortySixElks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreeMobile: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreshdesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGatewayApi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGoogleChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportHelpScout: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportInfobip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportIqsms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportKazInfoTeh: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLightSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLineNotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLinkedIn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMailjet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMastodon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMattermost: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMercure: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageBird: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageMedia: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMicrosoftTeams: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMobyt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOctopush: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOneSignal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOpsgenie: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOrangeSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOvhCloud: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerDuty: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerTree: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPlivo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushbullet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushover: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRingCentral: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRocketChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendberry: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendinblue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSimpleTextin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSinch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSlack: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSms77: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsBiuras: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsFactor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsapi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsmode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSpotHit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelegram: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelnyx: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTermii: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTrello: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTurboSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwilio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportVonage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportWebhook: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportYunpian: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZendesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZulip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'AlertService.jsonld-post',
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export type AlertServiceJsonldPost = Static<typeof AlertServiceJsonldPostSchema>

export const AlertServiceJsonldPutSchema = Type.Object(
  {
    alertServiceName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the alert service. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    alertServiceNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the alert service. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mediaObjects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
      }),
    ),
    recipientEmailAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The email address where alerts will be sent.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    recipientPhoneNumber: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
      }),
      Type.Null(),
    ]),
    transportAlerta: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAllMySms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportAmazonSns: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportBandwidth: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportChatwork: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickSend: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportClickatell: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportContactEveryone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportDiscord: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEngagespot: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportEsendex: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportExpo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFirebase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFortySixElks: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreeMobile: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportFreshdesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGatewayApi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGoogleChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportGotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportHelpScout: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportInfobip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportIqsms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportKazInfoTeh: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLightSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLineNotify: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportLinkedIn: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMailjet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMastodon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMattermost: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMercure: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageBird: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMessageMedia: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMicrosoftTeams: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportMobyt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOctopush: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOneSignal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOpsgenie: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOrangeSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportOvhCloud: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerDuty: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPagerTree: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPlivo: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushbullet: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushover: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportPushy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRingCentral: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportRocketChat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendberry: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSendinblue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSimpleTextin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSinch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSlack: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSms77: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsBiuras: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsFactor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsapi: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSmsmode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportSpotHit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelegram: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTelnyx: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTermii: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTrello: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTurboSms: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwilio: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportTwitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportVonage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportWebhook: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportYunpian: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZendesk: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    transportZulip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'AlertService.jsonld-put',
    description:
      'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
    deprecated: false,
  },
)

export type AlertServiceJsonldPut = Static<typeof AlertServiceJsonldPutSchema>

export const AlertServiceTransportCodeGetSchema = Type.Object(
  {
    codeName: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'AlertServiceTransportCode-get',
    description:
      'The AlertServiceTransportCode resource is a set of codes that describes the type of transport that is used by an alert service.',
    deprecated: false,
  },
)

export type AlertServiceTransportCodeGet = Static<typeof AlertServiceTransportCodeGetSchema>

export const AlertServiceTransportCodeJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    codeName: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'AlertServiceTransportCode.jsonld-get',
    description:
      'The AlertServiceTransportCode resource is a set of codes that describes the type of transport that is used by an alert service.',
    deprecated: false,
  },
)

export type AlertServiceTransportCodeJsonldGet = Static<
  typeof AlertServiceTransportCodeJsonldGetSchema
>

export const CreditsConsumptionGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the resource instance was created. This date-time is in the UTC timezone.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    creditsConsumptionEventCode: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The type of event that consumed the credits.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    creditsConsumptionNotes: Type.Optional(
      Type.Union([
        Type.String({ description: 'Notes that add additional information to the resource.' }),
        Type.Null(),
      ]),
    ),
    creditsEventId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of the event (Ping resource or AlertLog resource) that consumed the credits.',
        }),
        Type.Null(),
      ]),
    ),
    creditsEventIri: Type.Optional(
      Type.Union([
        Type.String({ description: 'The IRI of the event that is related to this resource.' }),
        Type.Null(),
      ]),
    ),
    creditsUsed: Type.Optional(
      Type.Union([
        Type.String({ description: 'The number of credits that were consumed.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreditsConsumption-get',
    description:
      'The CreditsConsumption resource is a chronological record of all the credits that have been consumed, including the reason for the consumption.',
    deprecated: false,
  },
)

export type CreditsConsumptionGet = Static<typeof CreditsConsumptionGetSchema>

export const CreditsConsumptionJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the resource instance was created. This date-time is in the UTC timezone.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    creditsConsumptionEventCode: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The type of event that consumed the credits.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    creditsConsumptionNotes: Type.Optional(
      Type.Union([
        Type.String({ description: 'Notes that add additional information to the resource.' }),
        Type.Null(),
      ]),
    ),
    creditsEventId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'The ID of the event (Ping resource or AlertLog resource) that consumed the credits.',
        }),
        Type.Null(),
      ]),
    ),
    creditsEventIri: Type.Optional(
      Type.Union([
        Type.String({ description: 'The IRI of the event that is related to this resource.' }),
        Type.Null(),
      ]),
    ),
    creditsUsed: Type.Optional(
      Type.Union([
        Type.String({ description: 'The number of credits that were consumed.', readOnly: true }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreditsConsumption.jsonld-get',
    description:
      'The CreditsConsumption resource is a chronological record of all the credits that have been consumed, including the reason for the consumption.',
    deprecated: false,
  },
)

export type CreditsConsumptionJsonldGet = Static<typeof CreditsConsumptionJsonldGetSchema>

export const HttpMethodCodeGetSchema = Type.Object(
  {
    codeName: Type.Optional(Type.String({ description: 'The name of the code.', readOnly: true })),
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The unique identifier of the resource instance.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'HttpMethodCode-get',
    description:
      'The HttpMethodCode resource is a set of codes that describes the possible methods that can used used when making an HTTP request.',
    deprecated: false,
  },
)

export type HttpMethodCodeGet = Static<typeof HttpMethodCodeGetSchema>

export const HttpMethodCodeJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    codeName: Type.Optional(Type.String({ description: 'The name of the code.', readOnly: true })),
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The unique identifier of the resource instance.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'HttpMethodCode.jsonld-get',
    description:
      'The HttpMethodCode resource is a set of codes that describes the possible methods that can used used when making an HTTP request.',
    deprecated: false,
  },
)

export type HttpMethodCodeJsonldGet = Static<typeof HttpMethodCodeJsonldGetSchema>

export const MediaObjectGetSchema = Type.Object(
  {
    contentUrl: Type.Optional(
      Type.Union([
        Type.String({ description: 'Where the media file can be accessed.' }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    fileSize: Type.Optional(
      Type.Union([Type.Integer({ description: 'The size of the media file.' }), Type.Null()]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    keywords: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'A string of keywords that can be used to search for a resource. Max 100 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mimeType: Type.Optional(
      Type.Union([Type.String({ description: 'The mime type of the media file.' }), Type.Null()]),
    ),
    originalName: Type.Optional(
      Type.Union([
        Type.String({ description: 'The original name of the media file.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MediaObject-get',
    description:
      'The MediaObject resource is a collection of media objects that can be attached to alerts that are dispatched via an email transport.',
    deprecated: false,
  },
)

export type MediaObjectGet = Static<typeof MediaObjectGetSchema>

export const MediaObjectJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    contentUrl: Type.Optional(
      Type.Union([
        Type.String({ description: 'Where the media file can be accessed.' }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    fileSize: Type.Optional(
      Type.Union([Type.Integer({ description: 'The size of the media file.' }), Type.Null()]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    keywords: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'A string of keywords that can be used to search for a resource. Max 100 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mimeType: Type.Optional(
      Type.Union([Type.String({ description: 'The mime type of the media file.' }), Type.Null()]),
    ),
    originalName: Type.Optional(
      Type.Union([
        Type.String({ description: 'The original name of the media file.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MediaObject.jsonld-get',
    description:
      'The MediaObject resource is a collection of media objects that can be attached to alerts that are dispatched via an email transport.',
    deprecated: false,
  },
)

export type MediaObjectJsonldGet = Static<typeof MediaObjectJsonldGetSchema>

export const MonitorGetSchema = Type.Object(
  {
    alertPayloadExtended: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertPayloadShort: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertServices: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The alert services that are related to this resource.',
      }),
    ),
    allowUnauthenticatedPings: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    contentCheckUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    contentCheckXpathFilter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    graceSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        Type.Null(),
      ]),
    ),
    humanizedInterval: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The expected ping / run interval of this monitor in human readable form.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    internalMonitorName: Type.Optional(
      Type.String({
        description:
          'The internal name of the monitor. This name is used in alerts when you use the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. The monitorName field is used when you use your own alert services.',
      }),
    ),
    intervalDays: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalHours: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMinutes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMonths: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalYears: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    isMonitorPaused: Type.Optional(
      Type.Boolean({
        description: 'Indicates that the monitor is paused and will not send alerts.',
      }),
    ),
    lastPingAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the last ping was received. This date-time is in the UTC timezone.',
        }),
        Type.Null(),
      ]),
    ),
    monitorName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      Type.Null(),
    ]),
    monitorNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    monitorStatusCode: Type.Optional(Type.String({ description: 'The status of the monitor.' })),
    monitorTypeCode: Type.Union([
      Type.String({ description: 'The type of the monitor.' }),
      Type.Null(),
    ]),
    nextPingAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the next ping is expected. This date-time is in the UTC timezone.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pingSecret: Type.Optional(
      Type.String({
        description:
          'A secret key that can be sent in the X_PING_SECRET HTTP request header of a ping for additional security. Sending the secret is recommended for unauthenticated ping requests. It is redundant for OAuth authenticated ping requests that have the "Authorization: Bearer" header.',
      }),
    ),
    publicDescription: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    startMonitorAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        Type.Null(),
      ]),
    ),
    startMonitorAtUtc: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The startMonitorAt date-time in the UTC timezone.',
        }),
        Type.Null(),
      ]),
    ),
    systemMessages: Type.Optional(
      Type.Array(Type.String(), { description: 'Service notes regarding the resource.' }),
    ),
    timezoneCode: Type.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        Type.Null(),
      ]),
    ),
    webResponseUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Monitor-get',
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export type MonitorGet = Static<typeof MonitorGetSchema>

export const MonitorPostSchema = Type.Object(
  {
    alertPayloadExtended: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertPayloadShort: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertServices: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The alert services that are related to this resource.',
      }),
    ),
    allowUnauthenticatedPings: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    contentCheckUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    contentCheckXpathFilter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    graceSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        Type.Null(),
      ]),
    ),
    intervalDays: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalHours: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMinutes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMonths: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalYears: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    isMonitorPaused: Type.Optional(
      Type.Boolean({
        description: 'Indicates that the monitor is paused and will not send alerts.',
      }),
    ),
    monitorName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      Type.Null(),
    ]),
    monitorNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    monitorTypeCode: Type.Union([
      Type.String({ description: 'The type of the monitor.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    publicDescription: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    startMonitorAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        Type.Null(),
      ]),
    ),
    timezoneCode: Type.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        Type.Null(),
      ]),
    ),
    webResponseUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Monitor-post',
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export type MonitorPost = Static<typeof MonitorPostSchema>

export const MonitorPutSchema = Type.Object(
  {
    alertPayloadExtended: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertPayloadShort: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertServices: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The alert services that are related to this resource.',
      }),
    ),
    allowUnauthenticatedPings: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    contentCheckUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    contentCheckXpathFilter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    graceSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        Type.Null(),
      ]),
    ),
    intervalDays: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalHours: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMinutes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMonths: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalYears: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    isMonitorPaused: Type.Optional(
      Type.Boolean({
        description: 'Indicates that the monitor is paused and will not send alerts.',
      }),
    ),
    monitorName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      Type.Null(),
    ]),
    monitorNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    publicDescription: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    startMonitorAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        Type.Null(),
      ]),
    ),
    timezoneCode: Type.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        Type.Null(),
      ]),
    ),
    webResponseUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Monitor-put',
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export type MonitorPut = Static<typeof MonitorPutSchema>

export const MonitorJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    alertPayloadExtended: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertPayloadShort: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertServices: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The alert services that are related to this resource.',
      }),
    ),
    allowUnauthenticatedPings: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    contentCheckUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    contentCheckXpathFilter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    graceSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        Type.Null(),
      ]),
    ),
    humanizedInterval: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The expected ping / run interval of this monitor in human readable form.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    internalMonitorName: Type.Optional(
      Type.String({
        description:
          'The internal name of the monitor. This name is used in alerts when you use the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. The monitorName field is used when you use your own alert services.',
      }),
    ),
    intervalDays: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalHours: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMinutes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMonths: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalYears: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    isMonitorPaused: Type.Optional(
      Type.Boolean({
        description: 'Indicates that the monitor is paused and will not send alerts.',
      }),
    ),
    lastPingAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the last ping was received. This date-time is in the UTC timezone.',
        }),
        Type.Null(),
      ]),
    ),
    monitorName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      Type.Null(),
    ]),
    monitorNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    monitorStatusCode: Type.Optional(Type.String({ description: 'The status of the monitor.' })),
    monitorTypeCode: Type.Union([
      Type.String({ description: 'The type of the monitor.' }),
      Type.Null(),
    ]),
    nextPingAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the next ping is expected. This date-time is in the UTC timezone.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pingSecret: Type.Optional(
      Type.String({
        description:
          'A secret key that can be sent in the X_PING_SECRET HTTP request header of a ping for additional security. Sending the secret is recommended for unauthenticated ping requests. It is redundant for OAuth authenticated ping requests that have the "Authorization: Bearer" header.',
      }),
    ),
    publicDescription: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    startMonitorAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        Type.Null(),
      ]),
    ),
    startMonitorAtUtc: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The startMonitorAt date-time in the UTC timezone.',
        }),
        Type.Null(),
      ]),
    ),
    systemMessages: Type.Optional(
      Type.Array(Type.String(), { description: 'Service notes regarding the resource.' }),
    ),
    timezoneCode: Type.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        Type.Null(),
      ]),
    ),
    webResponseUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Monitor.jsonld-get',
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export type MonitorJsonldGet = Static<typeof MonitorJsonldGetSchema>

export const MonitorJsonldPostSchema = Type.Object(
  {
    alertPayloadExtended: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertPayloadShort: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertServices: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The alert services that are related to this resource.',
      }),
    ),
    allowUnauthenticatedPings: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    contentCheckUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    contentCheckXpathFilter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    graceSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        Type.Null(),
      ]),
    ),
    intervalDays: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalHours: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMinutes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMonths: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalYears: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    isMonitorPaused: Type.Optional(
      Type.Boolean({
        description: 'Indicates that the monitor is paused and will not send alerts.',
      }),
    ),
    monitorName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      Type.Null(),
    ]),
    monitorNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    monitorTypeCode: Type.Union([
      Type.String({ description: 'The type of the monitor.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    publicDescription: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    startMonitorAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        Type.Null(),
      ]),
    ),
    timezoneCode: Type.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        Type.Null(),
      ]),
    ),
    webResponseUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Monitor.jsonld-post',
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export type MonitorJsonldPost = Static<typeof MonitorJsonldPostSchema>

export const MonitorJsonldPutSchema = Type.Object(
  {
    alertPayloadExtended: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2100000,
          description:
            'Payload that must be sent in the body of each alert when you use your own email or webhook alert services. This is the body for email alerts and the request body for webhook alerts. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 2 MB characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertPayloadShort: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 100,
          description:
            'Payload that must be sent in the body of each alert when you use your own short message alert services. This also serves as the subject for email alerts. Not used for webhooks. This text is not sent when using the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. Max 100 characters.',
        }),
        Type.Null(),
      ]),
    ),
    alertServices: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The alert services that are related to this resource.',
      }),
    ),
    allowUnauthenticatedPings: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the monitor will accept pings that are not OAuth authenticated.',
      }),
    ),
    contentCheckMustNotExist: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the Web Content monitor must verify the absence of the text or the Xpath node, and dispatch an alert if it is present. The default behavior is to verify the presence of the text or the Xpath node, and dispatch an alert if it is absent.',
      }),
    ),
    contentCheckText: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The text (case-insensitive) that must or must not be present at the contentCheckUrl. If contentCheckXpathFilter is supplied, then the only the text within that nodes is evaluated, otherwise text on the entire web page is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    contentCheckUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Content monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    contentCheckXpathFilter: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Xpath filter (<a href="https://en.wikipedia.org/wiki/XPath">Xpath</a>, <a href="https://devhints.io/xpath">Xpath Cheatsheet</a>) that selects a specific node in the HTML of the target web page. If contentCheckText is supplied, then only the text within the selected node is evaluated. If contentCheckText is left empty, then the presence or the absence of the selected node is evaluated.',
        }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    graceSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of grace seconds after expiry of the time when the next ping was expected, before raising an alert. The number of grace seconds to allow before classifying a Measured Monitor task duration as an anomaly.',
        }),
        Type.Null(),
      ]),
    ),
    intervalDays: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of days in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalHours: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of hours in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMinutes: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of minutes in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalMonths: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of months in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalSeconds: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of seconds in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    intervalYears: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of years in the expected ping / run / measured / scheduled interval. Can be left blank. Can be specified together with any combination of the other interval fields.',
        }),
        Type.Null(),
      ]),
    ),
    isMonitorPaused: Type.Optional(
      Type.Boolean({
        description: 'Indicates that the monitor is paused and will not send alerts.',
      }),
    ),
    monitorName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the monitor. Max 255 characters.' }),
      Type.Null(),
    ]),
    monitorNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the monitor. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    publicDescription: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'A text description of the monitor that is accessible to unauthenticated users that receive an alert from the monitor. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    startMonitorAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When to start the Regular Interval type monitor or Heartbeat type monitor, or when to send the first alert of the Scheduled Repeatable Alert monitor. Cannot be blank for a Regular Interval, Heartbeat, or Scheduled Repeatable Alert type monitor, must be blank for other monitors types. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored.',
        }),
        Type.Null(),
      ]),
    ),
    timezoneCode: Type.String({
      description:
        'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
    }),
    webResponseSecondsLimit: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
        }),
        Type.Null(),
      ]),
    ),
    webResponseUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL that the Web Response monitor type must evaluate for the specified conditions.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Monitor.jsonld-put',
    description:
      'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
    deprecated: false,
  },
)

export type MonitorJsonldPut = Static<typeof MonitorJsonldPutSchema>

export const MonitorStatusCodeGetSchema = Type.Object(
  {
    codeDescription: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'MonitorStatusCode-get',
    description:
      'The MonitorStatusCode resource is a set of codes that describes the possible statuses of a monitor.',
    deprecated: false,
  },
)

export type MonitorStatusCodeGet = Static<typeof MonitorStatusCodeGetSchema>

export const MonitorStatusCodeJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    codeDescription: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'MonitorStatusCode.jsonld-get',
    description:
      'The MonitorStatusCode resource is a set of codes that describes the possible statuses of a monitor.',
    deprecated: false,
  },
)

export type MonitorStatusCodeJsonldGet = Static<typeof MonitorStatusCodeJsonldGetSchema>

export const MonitorStatusLogGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    monitor: Type.Optional(
      Type.String({ description: 'The monitor that is related to this resource instance.' }),
    ),
    monitorStatusCode: Type.Optional(Type.String({ description: 'The status of the monitor.' })),
    partition: Type.Optional(
      Type.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    ping: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ping that triggered this resource instance.' }),
        Type.Null(),
      ]),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MonitorStatusLog-get',
    description:
      'The MonitorStatusLog resource is a chronological record of all the changes in status that monitors have undergone.',
    deprecated: false,
  },
)

export type MonitorStatusLogGet = Static<typeof MonitorStatusLogGetSchema>

export const MonitorStatusLogJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    monitor: Type.Optional(
      Type.String({ description: 'The monitor that is related to this resource instance.' }),
    ),
    monitorStatusCode: Type.Optional(Type.String({ description: 'The status of the monitor.' })),
    partition: Type.Optional(
      Type.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    ping: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ping that triggered this resource instance.' }),
        Type.Null(),
      ]),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MonitorStatusLog.jsonld-get',
    description:
      'The MonitorStatusLog resource is a chronological record of all the changes in status that monitors have undergone.',
    deprecated: false,
  },
)

export type MonitorStatusLogJsonldGet = Static<typeof MonitorStatusLogJsonldGetSchema>

export const MonitorTypeCodeGetSchema = Type.Object(
  {
    codeDescription: Type.Optional(Type.String({ readOnly: true })),
    codeDescriptionExpanded: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'MonitorTypeCode-get',
    description:
      'The MonitorTypeCode resource is a set of codes that describes the different types of monitors that are available.',
    deprecated: false,
  },
)

export type MonitorTypeCodeGet = Static<typeof MonitorTypeCodeGetSchema>

export const MonitorTypeCodeJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    codeDescription: Type.Optional(Type.String({ readOnly: true })),
    codeDescriptionExpanded: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'MonitorTypeCode.jsonld-get',
    description:
      'The MonitorTypeCode resource is a set of codes that describes the different types of monitors that are available.',
    deprecated: false,
  },
)

export type MonitorTypeCodeJsonldGet = Static<typeof MonitorTypeCodeJsonldGetSchema>

export const PartitionGetSchema = Type.Object(
  {
    alertServices: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The alert services that are related to this resource.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    monitors: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The monitors that are associated with this partition.',
      }),
    ),
    partitionName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the partition. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    partitionNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    teamInvitations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The team invitations that are related to this resource.',
      }),
    ),
    teamMembers: Type.Optional(
      Type.Array(Type.String(), { description: 'The team members of this resource.' }),
    ),
  },
  {
    ref: 'Partition-get',
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export type PartitionGet = Static<typeof PartitionGetSchema>

export const PartitionPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partitionName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the partition. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    partitionNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Partition-post',
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export type PartitionPost = Static<typeof PartitionPostSchema>

export const PartitionPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partitionName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the partition. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    partitionNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Partition-put',
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export type PartitionPut = Static<typeof PartitionPutSchema>

export const PartitionJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    alertServices: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The alert services that are related to this resource.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    monitors: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The monitors that are associated with this partition.',
      }),
    ),
    partitionName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the partition. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    partitionNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    teamInvitations: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The team invitations that are related to this resource.',
      }),
    ),
    teamMembers: Type.Optional(
      Type.Array(Type.String(), { description: 'The team members of this resource.' }),
    ),
  },
  {
    ref: 'Partition.jsonld-get',
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export type PartitionJsonldGet = Static<typeof PartitionJsonldGetSchema>

export const PartitionJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partitionName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the partition. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    partitionNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Partition.jsonld-post',
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export type PartitionJsonldPost = Static<typeof PartitionJsonldPostSchema>

export const PartitionJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partitionName: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The name of the partition. Max 255 characters.',
      }),
      Type.Null(),
    ]),
    partitionNotes: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 10000,
          description:
            'Notes about the partition. Max 10,000 characters. Formatting using Markdown is allowed. HTML will be removed.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Partition.jsonld-put',
    description:
      'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
    deprecated: false,
  },
)

export type PartitionJsonldPut = Static<typeof PartitionJsonldPutSchema>

export const PingGetSchema = Type.Object(
  {
    alertLogs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The alert logs that are related to this resource instance.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    expectNextPingAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        Type.Null(),
      ]),
    ),
    expectNextPingAtEpoch: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    ipAddress: Type.Optional(
      Type.Union([
        Type.String({ description: 'The IP address where this resource originated.' }),
        Type.Null(),
      ]),
    ),
    monitor: Type.String({ description: 'The monitor that is related to this resource instance.' }),
    monitorStatusLog: Type.Optional(
      Type.Union([
        Type.String({ description: 'The monitor status that resulted from the ping.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.Optional(
      Type.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    pingCustomCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
        }),
        Type.Null(),
      ]),
    ),
    pingCustomPayload: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
        }),
        Type.Null(),
      ]),
    ),
    pingMethodCode: Type.Optional(Type.String({ description: 'The method of the ping.' })),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Ping-get',
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  },
)

export type PingGet = Static<typeof PingGetSchema>

export const PingPostSchema = Type.Object(
  {
    expectNextPingAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        Type.Null(),
      ]),
    ),
    expectNextPingAtEpoch: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        Type.Null(),
      ]),
    ),
    monitor: Type.String({ description: 'The monitor that is related to this resource instance.' }),
    pingCustomCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
        }),
        Type.Null(),
      ]),
    ),
    pingCustomPayload: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Ping-post',
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  },
)

export type PingPost = Static<typeof PingPostSchema>

export const PingJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    alertLogs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The alert logs that are related to this resource instance.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    expectNextPingAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        Type.Null(),
      ]),
    ),
    expectNextPingAtEpoch: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    ipAddress: Type.Optional(
      Type.Union([
        Type.String({ description: 'The IP address where this resource originated.' }),
        Type.Null(),
      ]),
    ),
    monitor: Type.String({ description: 'The monitor that is related to this resource instance.' }),
    monitorStatusLog: Type.Optional(
      Type.Union([
        Type.String({ description: 'The monitor status that resulted from the ping.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.Optional(
      Type.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    pingCustomCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
        }),
        Type.Null(),
      ]),
    ),
    pingCustomPayload: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
        }),
        Type.Null(),
      ]),
    ),
    pingMethodCode: Type.Optional(Type.String({ description: 'The method of the ping.' })),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Ping.jsonld-get',
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  },
)

export type PingJsonldGet = Static<typeof PingJsonldGetSchema>

export const PingJsonldPostSchema = Type.Object(
  {
    expectNextPingAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        Type.Null(),
      ]),
    ),
    expectNextPingAtEpoch: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
        }),
        Type.Null(),
      ]),
    ),
    monitor: Type.String({ description: 'The monitor that is related to this resource instance.' }),
    pingCustomCode: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
        }),
        Type.Null(),
      ]),
    ),
    pingCustomPayload: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Ping.jsonld-post',
    description:
      'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
    deprecated: false,
  },
)

export type PingJsonldPost = Static<typeof PingJsonldPostSchema>

export const PingMethodCodeGetSchema = Type.Object(
  {
    codeName: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'PingMethodCode-get',
    description:
      'The PingMethodCode resource is a set of codes that describes the different methods of sending pings.',
    deprecated: false,
  },
)

export type PingMethodCodeGet = Static<typeof PingMethodCodeGetSchema>

export const PingMethodCodeJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    codeName: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'PingMethodCode.jsonld-get',
    description:
      'The PingMethodCode resource is a set of codes that describes the different methods of sending pings.',
    deprecated: false,
  },
)

export type PingMethodCodeJsonldGet = Static<typeof PingMethodCodeJsonldGetSchema>

export const TeamInvitationGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    inviteeEmail: Type.Union([
      Type.String({
        format: 'email',
        description: 'The email address of the person that is being invited.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    inviteeFirstName: Type.Union([
      Type.String({ description: 'The first name of the person that is being invited.' }),
      Type.Null(),
    ]),
    inviteeLastName: Type.Union([
      Type.String({ description: 'The last name of the person that is being invited.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    statusAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the current status too effect. This date-time is in the UTC timezone. ',
      }),
    ),
    teamInvitationStatus: Type.Optional(
      Type.String({ description: 'The current status of the invitation.', readOnly: true }),
    ),
    teamMemberRoleCode: Type.Optional(
      Type.String({ description: 'The role of the team member on the team.' }),
    ),
  },
  {
    ref: 'TeamInvitation-get',
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  },
)

export type TeamInvitationGet = Static<typeof TeamInvitationGetSchema>

export const TeamInvitationPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    inviteeEmail: Type.Union([
      Type.String({
        format: 'email',
        description: 'The email address of the person that is being invited.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    inviteeFirstName: Type.Union([
      Type.String({ description: 'The first name of the person that is being invited.' }),
      Type.Null(),
    ]),
    inviteeLastName: Type.Union([
      Type.String({ description: 'The last name of the person that is being invited.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    teamMemberRoleCode: Type.Optional(
      Type.String({ description: 'The role of the team member on the team.' }),
    ),
  },
  {
    ref: 'TeamInvitation-post',
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  },
)

export type TeamInvitationPost = Static<typeof TeamInvitationPostSchema>

export const TeamInvitationJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    inviteeEmail: Type.Union([
      Type.String({
        format: 'email',
        description: 'The email address of the person that is being invited.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    inviteeFirstName: Type.Union([
      Type.String({ description: 'The first name of the person that is being invited.' }),
      Type.Null(),
    ]),
    inviteeLastName: Type.Union([
      Type.String({ description: 'The last name of the person that is being invited.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    statusAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the current status too effect. This date-time is in the UTC timezone. ',
      }),
    ),
    teamInvitationStatus: Type.Optional(
      Type.String({ description: 'The current status of the invitation.', readOnly: true }),
    ),
    teamMemberRoleCode: Type.Optional(
      Type.String({ description: 'The role of the team member on the team.' }),
    ),
  },
  {
    ref: 'TeamInvitation.jsonld-get',
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  },
)

export type TeamInvitationJsonldGet = Static<typeof TeamInvitationJsonldGetSchema>

export const TeamInvitationJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    inviteeEmail: Type.Union([
      Type.String({
        format: 'email',
        description: 'The email address of the person that is being invited.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    inviteeFirstName: Type.Union([
      Type.String({ description: 'The first name of the person that is being invited.' }),
      Type.Null(),
    ]),
    inviteeLastName: Type.Union([
      Type.String({ description: 'The last name of the person that is being invited.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    teamMemberRoleCode: Type.Optional(
      Type.String({ description: 'The role of the team member on the team.' }),
    ),
  },
  {
    ref: 'TeamInvitation.jsonld-post',
    description:
      'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
    deprecated: false,
  },
)

export type TeamInvitationJsonldPost = Static<typeof TeamInvitationJsonldPostSchema>

export const TeamMemberGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.Optional(
      Type.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    teamMemberRoleCode: Type.Union([
      Type.String({ description: 'The role of the team member on the team.' }),
      Type.Null(),
    ]),
    userAccount: Type.Optional(
      Type.String({ description: 'The user account that is related to this resource.' }),
    ),
  },
  {
    ref: 'TeamMember-get',
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  },
)

export type TeamMemberGet = Static<typeof TeamMemberGetSchema>

export const TeamMemberPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    teamMemberRoleCode: Type.Union([
      Type.String({ description: 'The role of the team member on the team.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TeamMember-put',
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  },
)

export type TeamMemberPut = Static<typeof TeamMemberPutSchema>

export const TeamMemberJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
        readOnly: true,
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.Optional(
      Type.String({
        description:
          'The partition that contains this resource instance. The resource cannot be moved to another partition.',
      }),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    teamMemberRoleCode: Type.Union([
      Type.String({ description: 'The role of the team member on the team.' }),
      Type.Null(),
    ]),
    userAccount: Type.Optional(
      Type.String({ description: 'The user account that is related to this resource.' }),
    ),
  },
  {
    ref: 'TeamMember.jsonld-get',
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  },
)

export type TeamMemberJsonldGet = Static<typeof TeamMemberJsonldGetSchema>

export const TeamMemberJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    teamMemberRoleCode: Type.Union([
      Type.String({ description: 'The role of the team member on the team.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TeamMember.jsonld-put',
    description:
      'The TeamMember resource is a collection of active team members of the partitions in a user account.',
    deprecated: false,
  },
)

export type TeamMemberJsonldPut = Static<typeof TeamMemberJsonldPutSchema>

export const TeamMemberRoleCodeGetSchema = Type.Object(
  {
    codeDescription: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'TeamMemberRoleCode-get',
    description:
      'The TeamMemberRoleCode resource is a set of codes that describes the different roles that can be assigned to team members of partitions.',
    deprecated: false,
  },
)

export type TeamMemberRoleCodeGet = Static<typeof TeamMemberRoleCodeGetSchema>

export const TeamMemberRoleCodeJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    codeDescription: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'TeamMemberRoleCode.jsonld-get',
    description:
      'The TeamMemberRoleCode resource is a set of codes that describes the different roles that can be assigned to team members of partitions.',
    deprecated: false,
  },
)

export type TeamMemberRoleCodeJsonldGet = Static<typeof TeamMemberRoleCodeJsonldGetSchema>

export const TimezoneCodeGetSchema = Type.Object(
  {
    codeName: Type.Optional(Type.String({ description: 'The name of the code.', readOnly: true })),
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The unique identifier of the resource instance.' }),
        Type.Null(),
      ]),
    ),
    offsetFromUtc: Type.Optional(
      Type.Number({ description: 'The numeric offset from the UTC timezone.', readOnly: true }),
    ),
    timezoneDateString: Type.Optional(
      Type.String({
        description:
          'The text offset from the UTC timezone that forms part of the ISO 8601 date time format.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'TimezoneCode-get',
    description:
      'The TimezoneCode resource is a set of codes that describes the different international timezones.',
    deprecated: false,
  },
)

export type TimezoneCodeGet = Static<typeof TimezoneCodeGetSchema>

export const TimezoneCodeJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    codeName: Type.Optional(Type.String({ description: 'The name of the code.', readOnly: true })),
    id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The unique identifier of the resource instance.' }),
        Type.Null(),
      ]),
    ),
    offsetFromUtc: Type.Optional(
      Type.Number({ description: 'The numeric offset from the UTC timezone.', readOnly: true }),
    ),
    timezoneDateString: Type.Optional(
      Type.String({
        description:
          'The text offset from the UTC timezone that forms part of the ISO 8601 date time format.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'TimezoneCode.jsonld-get',
    description:
      'The TimezoneCode resource is a set of codes that describes the different international timezones.',
    deprecated: false,
  },
)

export type TimezoneCodeJsonldGet = Static<typeof TimezoneCodeJsonldGetSchema>

export const TransportAlertaGetSchema = Type.Object(
  {
    alertaApiKey: Type.Union([
      Type.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaCorrelate: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEnvironment: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The environment value for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEvent: Type.Union([
      Type.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaGroup: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaHost: Type.Union([
      Type.String({
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    alertaOrigin: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaResource: Type.Union([
      Type.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaService: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaSeverity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaStatus: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaTags: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAlerta-get',
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export type TransportAlertaGet = Static<typeof TransportAlertaGetSchema>

export const TransportAlertaPostSchema = Type.Object(
  {
    alertaApiKey: Type.Union([
      Type.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaCorrelate: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEnvironment: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The environment value for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEvent: Type.Union([
      Type.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaGroup: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaHost: Type.Union([
      Type.String({
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    alertaOrigin: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaResource: Type.Union([
      Type.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaService: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaSeverity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaStatus: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaTags: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAlerta-post',
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export type TransportAlertaPost = Static<typeof TransportAlertaPostSchema>

export const TransportAlertaPutSchema = Type.Object(
  {
    alertaApiKey: Type.Union([
      Type.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaCorrelate: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEnvironment: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The environment value for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEvent: Type.Union([
      Type.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaGroup: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaHost: Type.Union([
      Type.String({
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    alertaOrigin: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaResource: Type.Union([
      Type.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaService: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaSeverity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaStatus: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaTags: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAlerta-put',
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export type TransportAlertaPut = Static<typeof TransportAlertaPutSchema>

export const TransportAlertaJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    alertaApiKey: Type.Union([
      Type.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaCorrelate: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEnvironment: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The environment value for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEvent: Type.Union([
      Type.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaGroup: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaHost: Type.Union([
      Type.String({
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    alertaOrigin: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaResource: Type.Union([
      Type.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaService: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaSeverity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaStatus: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaTags: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAlerta.jsonld-get',
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export type TransportAlertaJsonldGet = Static<typeof TransportAlertaJsonldGetSchema>

export const TransportAlertaJsonldPostSchema = Type.Object(
  {
    alertaApiKey: Type.Union([
      Type.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaCorrelate: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEnvironment: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The environment value for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEvent: Type.Union([
      Type.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaGroup: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaHost: Type.Union([
      Type.String({
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    alertaOrigin: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaResource: Type.Union([
      Type.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaService: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaSeverity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaStatus: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaTags: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAlerta.jsonld-post',
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export type TransportAlertaJsonldPost = Static<typeof TransportAlertaJsonldPostSchema>

export const TransportAlertaJsonldPutSchema = Type.Object(
  {
    alertaApiKey: Type.Union([
      Type.String({ maxLength: 1000, description: 'The API key for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaCorrelate: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of related event names for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEnvironment: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The environment value for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaEvent: Type.Union([
      Type.String({ maxLength: 255, description: 'The event value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaGroup: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The group value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaHost: Type.Union([
      Type.String({
        description: 'The host name for the Alerta service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    alertaOrigin: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The origin value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaResource: Type.Union([
      Type.String({ maxLength: 255, description: 'The resource value for the Alerta service.' }),
      Type.Null(),
    ]),
    alertaService: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of affected services for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaSeverity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The severity value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaStatus: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The status value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    alertaTags: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The comma-separated list of tags for the Alerta service.',
        }),
        Type.Null(),
      ]),
    ),
    alertaType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The type value for the Alerta service.' }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAlerta.jsonld-put',
    description:
      'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
    deprecated: false,
  },
)

export type TransportAlertaJsonldPut = Static<typeof TransportAlertaJsonldPutSchema>

export const TransportAllMySmsGetSchema = Type.Object(
  {
    allMySmsApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    allMySmsFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        Type.Null(),
      ]),
    ),
    allMySmsLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The login credential for the Allmysms service.',
      }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAllMySms-get',
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export type TransportAllMySmsGet = Static<typeof TransportAllMySmsGetSchema>

export const TransportAllMySmsPostSchema = Type.Object(
  {
    allMySmsApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    allMySmsFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        Type.Null(),
      ]),
    ),
    allMySmsLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The login credential for the Allmysms service.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAllMySms-post',
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export type TransportAllMySmsPost = Static<typeof TransportAllMySmsPostSchema>

export const TransportAllMySmsPutSchema = Type.Object(
  {
    allMySmsApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    allMySmsFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        Type.Null(),
      ]),
    ),
    allMySmsLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The login credential for the Allmysms service.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAllMySms-put',
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export type TransportAllMySmsPut = Static<typeof TransportAllMySmsPutSchema>

export const TransportAllMySmsJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    allMySmsApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    allMySmsFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        Type.Null(),
      ]),
    ),
    allMySmsLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The login credential for the Allmysms service.',
      }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAllMySms.jsonld-get',
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export type TransportAllMySmsJsonldGet = Static<typeof TransportAllMySmsJsonldGetSchema>

export const TransportAllMySmsJsonldPostSchema = Type.Object(
  {
    allMySmsApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    allMySmsFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        Type.Null(),
      ]),
    ),
    allMySmsLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The login credential for the Allmysms service.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAllMySms.jsonld-post',
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export type TransportAllMySmsJsonldPost = Static<typeof TransportAllMySmsJsonldPostSchema>

export const TransportAllMySmsJsonldPutSchema = Type.Object(
  {
    allMySmsApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Allmysms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    allMySmsFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The sender value (default 36180) for the Allmysms service.',
        }),
        Type.Null(),
      ]),
    ),
    allMySmsLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The login credential for the Allmysms service.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAllMySms.jsonld-put',
    description:
      'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
    deprecated: false,
  },
)

export type TransportAllMySmsJsonldPut = Static<typeof TransportAllMySmsJsonldPutSchema>

export const TransportAmazonSnsGetSchema = Type.Object(
  {
    amazonSnsAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsRegion: Type.Union([
      Type.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsSecretKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAmazonSns-get',
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export type TransportAmazonSnsGet = Static<typeof TransportAmazonSnsGetSchema>

export const TransportAmazonSnsPostSchema = Type.Object(
  {
    amazonSnsAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsRegion: Type.Union([
      Type.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsSecretKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAmazonSns-post',
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export type TransportAmazonSnsPost = Static<typeof TransportAmazonSnsPostSchema>

export const TransportAmazonSnsPutSchema = Type.Object(
  {
    amazonSnsAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsRegion: Type.Union([
      Type.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsSecretKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAmazonSns-put',
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export type TransportAmazonSnsPut = Static<typeof TransportAmazonSnsPutSchema>

export const TransportAmazonSnsJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    amazonSnsAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsRegion: Type.Union([
      Type.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsSecretKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAmazonSns.jsonld-get',
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export type TransportAmazonSnsJsonldGet = Static<typeof TransportAmazonSnsJsonldGetSchema>

export const TransportAmazonSnsJsonldPostSchema = Type.Object(
  {
    amazonSnsAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsRegion: Type.Union([
      Type.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsSecretKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAmazonSns.jsonld-post',
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export type TransportAmazonSnsJsonldPost = Static<typeof TransportAmazonSnsJsonldPostSchema>

export const TransportAmazonSnsJsonldPutSchema = Type.Object(
  {
    amazonSnsAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsRegion: Type.Union([
      Type.String({ maxLength: 255, description: 'The region for the Amazon SNS service.' }),
      Type.Null(),
    ]),
    amazonSnsSecretKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret key for the Amazon SNS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportAmazonSns.jsonld-put',
    description:
      'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
    deprecated: false,
  },
)

export type TransportAmazonSnsJsonldPut = Static<typeof TransportAmazonSnsJsonldPutSchema>

export const TransportBandwidthGetSchema = Type.Object(
  {
    bandwidthAccountId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The account ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthApplicationId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      Type.Null(),
    ]),
    bandwidthPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    bandwidthUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportBandwidth-get',
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export type TransportBandwidthGet = Static<typeof TransportBandwidthGetSchema>

export const TransportBandwidthPostSchema = Type.Object(
  {
    bandwidthAccountId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The account ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthApplicationId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      Type.Null(),
    ]),
    bandwidthPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    bandwidthUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportBandwidth-post',
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export type TransportBandwidthPost = Static<typeof TransportBandwidthPostSchema>

export const TransportBandwidthPutSchema = Type.Object(
  {
    bandwidthAccountId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The account ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthApplicationId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      Type.Null(),
    ]),
    bandwidthPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    bandwidthUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportBandwidth-put',
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export type TransportBandwidthPut = Static<typeof TransportBandwidthPutSchema>

export const TransportBandwidthJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    bandwidthAccountId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The account ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthApplicationId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      Type.Null(),
    ]),
    bandwidthPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    bandwidthUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportBandwidth.jsonld-get',
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export type TransportBandwidthJsonldGet = Static<typeof TransportBandwidthJsonldGetSchema>

export const TransportBandwidthJsonldPostSchema = Type.Object(
  {
    bandwidthAccountId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The account ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthApplicationId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      Type.Null(),
    ]),
    bandwidthPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    bandwidthUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportBandwidth.jsonld-post',
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export type TransportBandwidthJsonldPost = Static<typeof TransportBandwidthJsonldPostSchema>

export const TransportBandwidthJsonldPutSchema = Type.Object(
  {
    bandwidthAccountId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The account ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthApplicationId: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The application ID value for the Bandwidth service.',
      }),
      Type.Null(),
    ]),
    bandwidthFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Bandwidth service.' }),
      Type.Null(),
    ]),
    bandwidthPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Bandwidth service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    bandwidthUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Bandwidth service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportBandwidth.jsonld-put',
    description:
      'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
    deprecated: false,
  },
)

export type TransportBandwidthJsonldPut = Static<typeof TransportBandwidthJsonldPutSchema>

export const TransportChatworkGetSchema = Type.Object(
  {
    chatworkApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    chatworkRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportChatwork-get',
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export type TransportChatworkGet = Static<typeof TransportChatworkGetSchema>

export const TransportChatworkPostSchema = Type.Object(
  {
    chatworkApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    chatworkRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportChatwork-post',
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export type TransportChatworkPost = Static<typeof TransportChatworkPostSchema>

export const TransportChatworkPutSchema = Type.Object(
  {
    chatworkApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    chatworkRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportChatwork-put',
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export type TransportChatworkPut = Static<typeof TransportChatworkPutSchema>

export const TransportChatworkJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    chatworkApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    chatworkRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportChatwork.jsonld-get',
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export type TransportChatworkJsonldGet = Static<typeof TransportChatworkJsonldGetSchema>

export const TransportChatworkJsonldPostSchema = Type.Object(
  {
    chatworkApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    chatworkRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportChatwork.jsonld-post',
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export type TransportChatworkJsonldPost = Static<typeof TransportChatworkJsonldPostSchema>

export const TransportChatworkJsonldPutSchema = Type.Object(
  {
    chatworkApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Chatwork service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    chatworkRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Chatwork service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportChatwork.jsonld-put',
    description:
      'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
    deprecated: false,
  },
)

export type TransportChatworkJsonldPut = Static<typeof TransportChatworkJsonldPutSchema>

export const TransportClickSendGetSchema = Type.Object(
  {
    clickSendApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickSendApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      Type.Null(),
    ]),
    clickSendFrom: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        Type.Null(),
      ]),
    ),
    clickSendFromEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    clickSendListId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    clickSendSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickSend-get',
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export type TransportClickSendGet = Static<typeof TransportClickSendGetSchema>

export const TransportClickSendPostSchema = Type.Object(
  {
    clickSendApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickSendApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      Type.Null(),
    ]),
    clickSendFrom: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        Type.Null(),
      ]),
    ),
    clickSendFromEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    clickSendListId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    clickSendSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickSend-post',
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export type TransportClickSendPost = Static<typeof TransportClickSendPostSchema>

export const TransportClickSendPutSchema = Type.Object(
  {
    clickSendApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickSendApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      Type.Null(),
    ]),
    clickSendFrom: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        Type.Null(),
      ]),
    ),
    clickSendFromEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    clickSendListId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    clickSendSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickSend-put',
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export type TransportClickSendPut = Static<typeof TransportClickSendPutSchema>

export const TransportClickSendJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    clickSendApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickSendApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      Type.Null(),
    ]),
    clickSendFrom: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        Type.Null(),
      ]),
    ),
    clickSendFromEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    clickSendListId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    clickSendSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickSend.jsonld-get',
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export type TransportClickSendJsonldGet = Static<typeof TransportClickSendJsonldGetSchema>

export const TransportClickSendJsonldPostSchema = Type.Object(
  {
    clickSendApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickSendApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      Type.Null(),
    ]),
    clickSendFrom: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        Type.Null(),
      ]),
    ),
    clickSendFromEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    clickSendListId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    clickSendSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickSend.jsonld-post',
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export type TransportClickSendJsonldPost = Static<typeof TransportClickSendJsonldPostSchema>

export const TransportClickSendJsonldPutSchema = Type.Object(
  {
    clickSendApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the ClickSend service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickSendApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the ClickSend service.' }),
      Type.Null(),
    ]),
    clickSendFrom: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The from value for the ClickSend service.' }),
        Type.Null(),
      ]),
    ),
    clickSendFromEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description:
            'The from email value where replies must be emailed for the ClickSend service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    clickSendListId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The recipient list ID value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    clickSendSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The source method of sending value for the ClickSend service.',
        }),
        Type.Null(),
      ]),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickSend.jsonld-put',
    description:
      'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
    deprecated: false,
  },
)

export type TransportClickSendJsonldPut = Static<typeof TransportClickSendJsonldPutSchema>

export const TransportClickatellGetSchema = Type.Object(
  {
    clickatellAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickatellFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickatell-get',
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export type TransportClickatellGet = Static<typeof TransportClickatellGetSchema>

export const TransportClickatellPostSchema = Type.Object(
  {
    clickatellAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickatellFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickatell-post',
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export type TransportClickatellPost = Static<typeof TransportClickatellPostSchema>

export const TransportClickatellPutSchema = Type.Object(
  {
    clickatellAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickatellFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickatell-put',
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export type TransportClickatellPut = Static<typeof TransportClickatellPutSchema>

export const TransportClickatellJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    clickatellAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickatellFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickatell.jsonld-get',
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export type TransportClickatellJsonldGet = Static<typeof TransportClickatellJsonldGetSchema>

export const TransportClickatellJsonldPostSchema = Type.Object(
  {
    clickatellAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickatellFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickatell.jsonld-post',
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export type TransportClickatellJsonldPost = Static<typeof TransportClickatellJsonldPostSchema>

export const TransportClickatellJsonldPutSchema = Type.Object(
  {
    clickatellAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Clickatell service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    clickatellFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Clickatell service.' }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportClickatell.jsonld-put',
    description:
      'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
    deprecated: false,
  },
)

export type TransportClickatellJsonldPut = Static<typeof TransportClickatellJsonldPutSchema>

export const TransportContactEveryoneGetSchema = Type.Object(
  {
    contactEveryoneCategory: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportContactEveryone-get',
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export type TransportContactEveryoneGet = Static<typeof TransportContactEveryoneGetSchema>

export const TransportContactEveryonePostSchema = Type.Object(
  {
    contactEveryoneCategory: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportContactEveryone-post',
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export type TransportContactEveryonePost = Static<typeof TransportContactEveryonePostSchema>

export const TransportContactEveryonePutSchema = Type.Object(
  {
    contactEveryoneCategory: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportContactEveryone-put',
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export type TransportContactEveryonePut = Static<typeof TransportContactEveryonePutSchema>

export const TransportContactEveryoneJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    contactEveryoneCategory: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportContactEveryone.jsonld-get',
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export type TransportContactEveryoneJsonldGet = Static<
  typeof TransportContactEveryoneJsonldGetSchema
>

export const TransportContactEveryoneJsonldPostSchema = Type.Object(
  {
    contactEveryoneCategory: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportContactEveryone.jsonld-post',
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export type TransportContactEveryoneJsonldPost = Static<
  typeof TransportContactEveryoneJsonldPostSchema
>

export const TransportContactEveryoneJsonldPutSchema = Type.Object(
  {
    contactEveryoneCategory: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the category that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneDiffusionName: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The label of the diffusion that will be displayed in the external service event logs of the ContactEveryone service.',
        }),
        Type.Null(),
      ]),
    ),
    contactEveryoneToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Contact Everyone service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportContactEveryone.jsonld-put',
    description:
      'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
    deprecated: false,
  },
)

export type TransportContactEveryoneJsonldPut = Static<
  typeof TransportContactEveryoneJsonldPutSchema
>

export const TransportDiscordGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    discordToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    discordWebhookId: Type.Union([
      Type.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportDiscord-get',
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export type TransportDiscordGet = Static<typeof TransportDiscordGetSchema>

export const TransportDiscordPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    discordToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    discordWebhookId: Type.Union([
      Type.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportDiscord-post',
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export type TransportDiscordPost = Static<typeof TransportDiscordPostSchema>

export const TransportDiscordPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    discordToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    discordWebhookId: Type.Union([
      Type.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportDiscord-put',
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export type TransportDiscordPut = Static<typeof TransportDiscordPutSchema>

export const TransportDiscordJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    discordToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    discordWebhookId: Type.Union([
      Type.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportDiscord.jsonld-get',
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export type TransportDiscordJsonldGet = Static<typeof TransportDiscordJsonldGetSchema>

export const TransportDiscordJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    discordToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    discordWebhookId: Type.Union([
      Type.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportDiscord.jsonld-post',
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export type TransportDiscordJsonldPost = Static<typeof TransportDiscordJsonldPostSchema>

export const TransportDiscordJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    discordToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Discord service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    discordWebhookId: Type.Union([
      Type.String({ maxLength: 255, description: 'The webhook ID for the Discord service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportDiscord.jsonld-put',
    description:
      'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
    deprecated: false,
  },
)

export type TransportDiscordJsonldPut = Static<typeof TransportDiscordJsonldPutSchema>

export const TransportEmailGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    emailFromAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The sender email address for the SMTP Email service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    emailFromName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    emailPort: Type.Union([
      Type.Integer({ exclusiveMinimum: 0, description: 'The port for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailServer: Type.Union([
      Type.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEmail-get',
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export type TransportEmailGet = Static<typeof TransportEmailGetSchema>

export const TransportEmailPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    emailFromAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The sender email address for the SMTP Email service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    emailFromName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    emailPort: Type.Union([
      Type.Integer({ exclusiveMinimum: 0, description: 'The port for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailServer: Type.Union([
      Type.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEmail-post',
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export type TransportEmailPost = Static<typeof TransportEmailPostSchema>

export const TransportEmailPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    emailFromAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The sender email address for the SMTP Email service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    emailFromName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    emailPort: Type.Union([
      Type.Integer({ exclusiveMinimum: 0, description: 'The port for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailServer: Type.Union([
      Type.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEmail-put',
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export type TransportEmailPut = Static<typeof TransportEmailPutSchema>

export const TransportEmailJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    emailFromAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The sender email address for the SMTP Email service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    emailFromName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    emailPort: Type.Union([
      Type.Integer({ exclusiveMinimum: 0, description: 'The port for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailServer: Type.Union([
      Type.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEmail.jsonld-get',
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export type TransportEmailJsonldGet = Static<typeof TransportEmailJsonldGetSchema>

export const TransportEmailJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    emailFromAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The sender email address for the SMTP Email service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    emailFromName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    emailPort: Type.Union([
      Type.Integer({ exclusiveMinimum: 0, description: 'The port for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailServer: Type.Union([
      Type.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEmail.jsonld-post',
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export type TransportEmailJsonldPost = Static<typeof TransportEmailJsonldPostSchema>

export const TransportEmailJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    emailFromAddress: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The sender email address for the SMTP Email service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    emailFromName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the SMTP Email service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    emailPort: Type.Union([
      Type.Integer({ exclusiveMinimum: 0, description: 'The port for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailServer: Type.Union([
      Type.String({ maxLength: 255, description: 'The server for the SMTP Email service.' }),
      Type.Null(),
    ]),
    emailUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the SMTP Email service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEmail.jsonld-put',
    description:
      'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
    deprecated: false,
  },
)

export type TransportEmailJsonldPut = Static<typeof TransportEmailJsonldPutSchema>

export const TransportEngagespotGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    engagespotApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    engagespotCampaignName: Type.Union([
      Type.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEngagespot-get',
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export type TransportEngagespotGet = Static<typeof TransportEngagespotGetSchema>

export const TransportEngagespotPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    engagespotApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    engagespotCampaignName: Type.Union([
      Type.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEngagespot-post',
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export type TransportEngagespotPost = Static<typeof TransportEngagespotPostSchema>

export const TransportEngagespotPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    engagespotApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    engagespotCampaignName: Type.Union([
      Type.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEngagespot-put',
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export type TransportEngagespotPut = Static<typeof TransportEngagespotPutSchema>

export const TransportEngagespotJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    engagespotApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    engagespotCampaignName: Type.Union([
      Type.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEngagespot.jsonld-get',
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export type TransportEngagespotJsonldGet = Static<typeof TransportEngagespotJsonldGetSchema>

export const TransportEngagespotJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    engagespotApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    engagespotCampaignName: Type.Union([
      Type.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEngagespot.jsonld-post',
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export type TransportEngagespotJsonldPost = Static<typeof TransportEngagespotJsonldPostSchema>

export const TransportEngagespotJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    engagespotApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the EngageSpot service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    engagespotCampaignName: Type.Union([
      Type.String({ maxLength: 255, description: 'The campaign name for the EngageSpot service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEngagespot.jsonld-put',
    description:
      'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
    deprecated: false,
  },
)

export type TransportEngagespotJsonldPut = Static<typeof TransportEngagespotJsonldPutSchema>

export const TransportEsendexGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    esendexAccountReference: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    esendexUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEsendex-get',
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export type TransportEsendexGet = Static<typeof TransportEsendexGetSchema>

export const TransportEsendexPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    esendexAccountReference: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    esendexUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEsendex-post',
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export type TransportEsendexPost = Static<typeof TransportEsendexPostSchema>

export const TransportEsendexPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    esendexAccountReference: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    esendexUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEsendex-put',
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export type TransportEsendexPut = Static<typeof TransportEsendexPutSchema>

export const TransportEsendexJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    esendexAccountReference: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    esendexUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEsendex.jsonld-get',
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export type TransportEsendexJsonldGet = Static<typeof TransportEsendexJsonldGetSchema>

export const TransportEsendexJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    esendexAccountReference: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    esendexUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEsendex.jsonld-post',
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export type TransportEsendexJsonldPost = Static<typeof TransportEsendexJsonldPostSchema>

export const TransportEsendexJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    esendexAccountReference: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The account reference that the message should be sent from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the Esendex service.',
      }),
      Type.Null(),
    ]),
    esendexPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Esendex service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    esendexUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The account email for the Esendex service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportEsendex.jsonld-put',
    description:
      'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
    deprecated: false,
  },
)

export type TransportEsendexJsonldPut = Static<typeof TransportEsendexJsonldPutSchema>

export const TransportExpoGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    expoToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportExpo-get',
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export type TransportExpoGet = Static<typeof TransportExpoGetSchema>

export const TransportExpoPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    expoToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportExpo-post',
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export type TransportExpoPost = Static<typeof TransportExpoPostSchema>

export const TransportExpoPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    expoToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportExpo-put',
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export type TransportExpoPut = Static<typeof TransportExpoPutSchema>

export const TransportExpoJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    expoToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportExpo.jsonld-get',
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export type TransportExpoJsonldGet = Static<typeof TransportExpoJsonldGetSchema>

export const TransportExpoJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    expoToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportExpo.jsonld-post',
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export type TransportExpoJsonldPost = Static<typeof TransportExpoJsonldPostSchema>

export const TransportExpoJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    expoToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Expo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportExpo.jsonld-put',
    description:
      'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
    deprecated: false,
  },
)

export type TransportExpoJsonldPut = Static<typeof TransportExpoJsonldPutSchema>

export const TransportFirebaseGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    firebasePassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    firebaseUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFirebase-get',
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export type TransportFirebaseGet = Static<typeof TransportFirebaseGetSchema>

export const TransportFirebasePostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    firebasePassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    firebaseUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFirebase-post',
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export type TransportFirebasePost = Static<typeof TransportFirebasePostSchema>

export const TransportFirebasePutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    firebasePassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    firebaseUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFirebase-put',
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export type TransportFirebasePut = Static<typeof TransportFirebasePutSchema>

export const TransportFirebaseJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    firebasePassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    firebaseUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFirebase.jsonld-get',
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export type TransportFirebaseJsonldGet = Static<typeof TransportFirebaseJsonldGetSchema>

export const TransportFirebaseJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    firebasePassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    firebaseUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFirebase.jsonld-post',
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export type TransportFirebaseJsonldPost = Static<typeof TransportFirebaseJsonldPostSchema>

export const TransportFirebaseJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    firebasePassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Firebase service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    firebaseUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Firebase service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFirebase.jsonld-put',
    description:
      'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
    deprecated: false,
  },
)

export type TransportFirebaseJsonldPut = Static<typeof TransportFirebaseJsonldPutSchema>

export const TransportFortySixElksGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    fortySixElksApiPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    fortySixElksApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      Type.Null(),
    ]),
    fortySixElksFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFortySixElks-get',
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export type TransportFortySixElksGet = Static<typeof TransportFortySixElksGetSchema>

export const TransportFortySixElksPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    fortySixElksApiPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    fortySixElksApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      Type.Null(),
    ]),
    fortySixElksFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFortySixElks-post',
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export type TransportFortySixElksPost = Static<typeof TransportFortySixElksPostSchema>

export const TransportFortySixElksPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    fortySixElksApiPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    fortySixElksApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      Type.Null(),
    ]),
    fortySixElksFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFortySixElks-put',
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export type TransportFortySixElksPut = Static<typeof TransportFortySixElksPutSchema>

export const TransportFortySixElksJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    fortySixElksApiPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    fortySixElksApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      Type.Null(),
    ]),
    fortySixElksFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFortySixElks.jsonld-get',
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export type TransportFortySixElksJsonldGet = Static<typeof TransportFortySixElksJsonldGetSchema>

export const TransportFortySixElksJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    fortySixElksApiPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    fortySixElksApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      Type.Null(),
    ]),
    fortySixElksFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFortySixElks.jsonld-post',
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export type TransportFortySixElksJsonldPost = Static<typeof TransportFortySixElksJsonldPostSchema>

export const TransportFortySixElksJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    fortySixElksApiPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the 46elks service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    fortySixElksApiUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The API username for the 46elks service.' }),
      Type.Null(),
    ]),
    fortySixElksFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The alphanumeric originator for the message to appear to originate from for the 46elks service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFortySixElks.jsonld-put',
    description:
      'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
    deprecated: false,
  },
)

export type TransportFortySixElksJsonldPut = Static<typeof TransportFortySixElksJsonldPutSchema>

export const TransportFreeMobileGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freeMobileApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freeMobileLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      Type.Null(),
    ]),
    freeMobilePhone: Type.Union([
      Type.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreeMobile-get',
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export type TransportFreeMobileGet = Static<typeof TransportFreeMobileGetSchema>

export const TransportFreeMobilePostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freeMobileApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freeMobileLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      Type.Null(),
    ]),
    freeMobilePhone: Type.Union([
      Type.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreeMobile-post',
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export type TransportFreeMobilePost = Static<typeof TransportFreeMobilePostSchema>

export const TransportFreeMobilePutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freeMobileApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freeMobileLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      Type.Null(),
    ]),
    freeMobilePhone: Type.Union([
      Type.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreeMobile-put',
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export type TransportFreeMobilePut = Static<typeof TransportFreeMobilePutSchema>

export const TransportFreeMobileJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freeMobileApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freeMobileLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      Type.Null(),
    ]),
    freeMobilePhone: Type.Union([
      Type.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreeMobile.jsonld-get',
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export type TransportFreeMobileJsonldGet = Static<typeof TransportFreeMobileJsonldGetSchema>

export const TransportFreeMobileJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freeMobileApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freeMobileLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      Type.Null(),
    ]),
    freeMobilePhone: Type.Union([
      Type.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreeMobile.jsonld-post',
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export type TransportFreeMobileJsonldPost = Static<typeof TransportFreeMobileJsonldPostSchema>

export const TransportFreeMobileJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freeMobileApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Free Mobile service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freeMobileLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Free Mobile service.' }),
      Type.Null(),
    ]),
    freeMobilePhone: Type.Union([
      Type.String({ maxLength: 255, description: 'The phone number for the Free Mobile service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreeMobile.jsonld-put',
    description:
      'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
    deprecated: false,
  },
)

export type TransportFreeMobileJsonldPut = Static<typeof TransportFreeMobileJsonldPutSchema>

export const TransportFreshdeskGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freshdeskApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freshdeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester email address for the Freshdesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    freshdeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      Type.Null(),
    ]),
    freshdeskPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ticket priority for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    freshdeskType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreshdesk-get',
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export type TransportFreshdeskGet = Static<typeof TransportFreshdeskGetSchema>

export const TransportFreshdeskPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freshdeskApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freshdeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester email address for the Freshdesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    freshdeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      Type.Null(),
    ]),
    freshdeskPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ticket priority for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    freshdeskType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreshdesk-post',
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export type TransportFreshdeskPost = Static<typeof TransportFreshdeskPostSchema>

export const TransportFreshdeskPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freshdeskApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freshdeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester email address for the Freshdesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    freshdeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      Type.Null(),
    ]),
    freshdeskPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ticket priority for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    freshdeskType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreshdesk-put',
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export type TransportFreshdeskPut = Static<typeof TransportFreshdeskPutSchema>

export const TransportFreshdeskJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freshdeskApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freshdeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester email address for the Freshdesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    freshdeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      Type.Null(),
    ]),
    freshdeskPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ticket priority for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    freshdeskType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreshdesk.jsonld-get',
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export type TransportFreshdeskJsonldGet = Static<typeof TransportFreshdeskJsonldGetSchema>

export const TransportFreshdeskJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freshdeskApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freshdeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester email address for the Freshdesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    freshdeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      Type.Null(),
    ]),
    freshdeskPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ticket priority for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    freshdeskType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreshdesk.jsonld-post',
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export type TransportFreshdeskJsonldPost = Static<typeof TransportFreshdeskJsonldPostSchema>

export const TransportFreshdeskJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    freshdeskApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Freshdesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    freshdeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester email address for the Freshdesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    freshdeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Freshdesk service (domain.freshdesk.com).',
      }),
      Type.Null(),
    ]),
    freshdeskPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ticket priority for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    freshdeskType: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The ticket type for the Freshdesk service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportFreshdesk.jsonld-put',
    description:
      'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
    deprecated: false,
  },
)

export type TransportFreshdeskJsonldPut = Static<typeof TransportFreshdeskJsonldPutSchema>

export const TransportGatewayApiGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gatewayApiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      Type.Null(),
    ]),
    gatewayApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGatewayApi-get',
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export type TransportGatewayApiGet = Static<typeof TransportGatewayApiGetSchema>

export const TransportGatewayApiPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gatewayApiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      Type.Null(),
    ]),
    gatewayApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGatewayApi-post',
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export type TransportGatewayApiPost = Static<typeof TransportGatewayApiPostSchema>

export const TransportGatewayApiPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gatewayApiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      Type.Null(),
    ]),
    gatewayApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGatewayApi-put',
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export type TransportGatewayApiPut = Static<typeof TransportGatewayApiPutSchema>

export const TransportGatewayApiJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gatewayApiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      Type.Null(),
    ]),
    gatewayApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGatewayApi.jsonld-get',
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export type TransportGatewayApiJsonldGet = Static<typeof TransportGatewayApiJsonldGetSchema>

export const TransportGatewayApiJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gatewayApiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      Type.Null(),
    ]),
    gatewayApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGatewayApi.jsonld-post',
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export type TransportGatewayApiJsonldPost = Static<typeof TransportGatewayApiJsonldPostSchema>

export const TransportGatewayApiJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gatewayApiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Gateway API service.' }),
      Type.Null(),
    ]),
    gatewayApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gateway API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGatewayApi.jsonld-put',
    description:
      'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
    deprecated: false,
  },
)

export type TransportGatewayApiJsonldPut = Static<typeof TransportGatewayApiJsonldPutSchema>

export const TransportGitterGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gitterRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      Type.Null(),
    ]),
    gitterToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGitter-get',
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export type TransportGitterGet = Static<typeof TransportGitterGetSchema>

export const TransportGitterPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gitterRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      Type.Null(),
    ]),
    gitterToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGitter-post',
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export type TransportGitterPost = Static<typeof TransportGitterPostSchema>

export const TransportGitterPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gitterRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      Type.Null(),
    ]),
    gitterToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGitter-put',
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export type TransportGitterPut = Static<typeof TransportGitterPutSchema>

export const TransportGitterJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gitterRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      Type.Null(),
    ]),
    gitterToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGitter.jsonld-get',
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export type TransportGitterJsonldGet = Static<typeof TransportGitterJsonldGetSchema>

export const TransportGitterJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gitterRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      Type.Null(),
    ]),
    gitterToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGitter.jsonld-post',
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export type TransportGitterJsonldPost = Static<typeof TransportGitterJsonldPostSchema>

export const TransportGitterJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gitterRoomId: Type.Union([
      Type.String({ maxLength: 255, description: 'The room ID for the Gitter service.' }),
      Type.Null(),
    ]),
    gitterToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Gitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGitter.jsonld-put',
    description:
      'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
    deprecated: false,
  },
)

export type TransportGitterJsonldPut = Static<typeof TransportGitterJsonldPutSchema>

export const TransportGoogleChatGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    googleChatAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    googleChatSpace: Type.Union([
      Type.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatThreadKey: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGoogleChat-get',
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export type TransportGoogleChatGet = Static<typeof TransportGoogleChatGetSchema>

export const TransportGoogleChatPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    googleChatAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    googleChatSpace: Type.Union([
      Type.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatThreadKey: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGoogleChat-post',
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export type TransportGoogleChatPost = Static<typeof TransportGoogleChatPostSchema>

export const TransportGoogleChatPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    googleChatAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    googleChatSpace: Type.Union([
      Type.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatThreadKey: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGoogleChat-put',
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export type TransportGoogleChatPut = Static<typeof TransportGoogleChatPutSchema>

export const TransportGoogleChatJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    googleChatAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    googleChatSpace: Type.Union([
      Type.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatThreadKey: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGoogleChat.jsonld-get',
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export type TransportGoogleChatJsonldGet = Static<typeof TransportGoogleChatJsonldGetSchema>

export const TransportGoogleChatJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    googleChatAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    googleChatSpace: Type.Union([
      Type.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatThreadKey: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGoogleChat.jsonld-post',
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export type TransportGoogleChatJsonldPost = Static<typeof TransportGoogleChatJsonldPostSchema>

export const TransportGoogleChatJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    googleChatAccessKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The access key for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Google Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    googleChatSpace: Type.Union([
      Type.String({ maxLength: 255, description: 'The space name for the Google Chat service.' }),
      Type.Null(),
    ]),
    googleChatThreadKey: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional thread key for the Google Chat service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGoogleChat.jsonld-put',
    description:
      'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
    deprecated: false,
  },
)

export type TransportGoogleChatJsonldPut = Static<typeof TransportGoogleChatJsonldPutSchema>

export const TransportGotifyGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gotifyApiUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 255,
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
    gotifyAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    gotifyPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The priority for the Gotify service.' }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGotify-get',
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export type TransportGotifyGet = Static<typeof TransportGotifyGetSchema>

export const TransportGotifyPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gotifyApiUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 255,
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
    gotifyAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    gotifyPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The priority for the Gotify service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGotify-post',
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export type TransportGotifyPost = Static<typeof TransportGotifyPostSchema>

export const TransportGotifyPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gotifyApiUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 255,
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
    gotifyAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    gotifyPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The priority for the Gotify service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGotify-put',
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export type TransportGotifyPut = Static<typeof TransportGotifyPutSchema>

export const TransportGotifyJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gotifyApiUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 255,
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
    gotifyAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    gotifyPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The priority for the Gotify service.' }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGotify.jsonld-get',
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export type TransportGotifyJsonldGet = Static<typeof TransportGotifyJsonldGetSchema>

export const TransportGotifyJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gotifyApiUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 255,
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
    gotifyAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    gotifyPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The priority for the Gotify service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGotify.jsonld-post',
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export type TransportGotifyJsonldPost = Static<typeof TransportGotifyJsonldPostSchema>

export const TransportGotifyJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    gotifyApiUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 255,
        description:
          'The API URL name for the Gotify service (https://example.com) - (do not include the path /message/createMessage).',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
    gotifyAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Gotify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    gotifyPriority: Type.Optional(
      Type.Union([
        Type.String({ description: 'The priority for the Gotify service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportGotify.jsonld-put',
    description:
      'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
    deprecated: false,
  },
)

export type TransportGotifyJsonldPut = Static<typeof TransportGotifyJsonldPutSchema>

export const TransportHelpScoutGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutCustomerEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester customer email address for the HelpScout service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    helpScoutMailboxId: Type.Optional(
      Type.Union([
        Type.Integer({
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutOauthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportHelpScout-get',
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export type TransportHelpScoutGet = Static<typeof TransportHelpScoutGetSchema>

export const TransportHelpScoutPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutCustomerEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester customer email address for the HelpScout service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    helpScoutMailboxId: Type.Optional(
      Type.Union([
        Type.Integer({
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutOauthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportHelpScout-post',
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export type TransportHelpScoutPost = Static<typeof TransportHelpScoutPostSchema>

export const TransportHelpScoutPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutCustomerEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester customer email address for the HelpScout service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    helpScoutMailboxId: Type.Optional(
      Type.Union([
        Type.Integer({
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutOauthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportHelpScout-put',
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export type TransportHelpScoutPut = Static<typeof TransportHelpScoutPutSchema>

export const TransportHelpScoutJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutCustomerEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester customer email address for the HelpScout service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    helpScoutMailboxId: Type.Optional(
      Type.Union([
        Type.Integer({
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutOauthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportHelpScout.jsonld-get',
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export type TransportHelpScoutJsonldGet = Static<typeof TransportHelpScoutJsonldGetSchema>

export const TransportHelpScoutJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutCustomerEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester customer email address for the HelpScout service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    helpScoutMailboxId: Type.Optional(
      Type.Union([
        Type.Integer({
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutOauthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportHelpScout.jsonld-post',
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export type TransportHelpScoutJsonldPost = Static<typeof TransportHelpScoutJsonldPostSchema>

export const TransportHelpScoutJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutCustomerEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The requester customer email address for the HelpScout service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    helpScoutMailboxId: Type.Optional(
      Type.Union([
        Type.Integer({
          exclusiveMinimum: 0,
          description: 'The mailbox ID for the HelpScout service.',
        }),
        Type.Null(),
      ]),
    ),
    helpScoutOauthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The OAuth token for the HelpScout service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportHelpScout.jsonld-put',
    description:
      'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
    deprecated: false,
  },
)

export type TransportHelpScoutJsonldPut = Static<typeof TransportHelpScoutJsonldPutSchema>

export const TransportInfobipGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    infobipAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    infobipFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      Type.Null(),
    ]),
    infobipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportInfobip-get',
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export type TransportInfobipGet = Static<typeof TransportInfobipGetSchema>

export const TransportInfobipPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    infobipAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    infobipFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      Type.Null(),
    ]),
    infobipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportInfobip-post',
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export type TransportInfobipPost = Static<typeof TransportInfobipPostSchema>

export const TransportInfobipPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    infobipAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    infobipFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      Type.Null(),
    ]),
    infobipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportInfobip-put',
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export type TransportInfobipPut = Static<typeof TransportInfobipPutSchema>

export const TransportInfobipJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    infobipAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    infobipFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      Type.Null(),
    ]),
    infobipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportInfobip.jsonld-get',
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export type TransportInfobipJsonldGet = Static<typeof TransportInfobipJsonldGetSchema>

export const TransportInfobipJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    infobipAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    infobipFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      Type.Null(),
    ]),
    infobipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportInfobip.jsonld-post',
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export type TransportInfobipJsonldPost = Static<typeof TransportInfobipJsonldPostSchema>

export const TransportInfobipJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    infobipAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Infobip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    infobipFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Infobip service.' }),
      Type.Null(),
    ]),
    infobipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Infobip service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportInfobip.jsonld-put',
    description:
      'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
    deprecated: false,
  },
)

export type TransportInfobipJsonldPut = Static<typeof TransportInfobipJsonldPutSchema>

export const TransportIqsmsGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    iqsmsFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportIqsms-get',
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export type TransportIqsmsGet = Static<typeof TransportIqsmsGetSchema>

export const TransportIqsmsPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    iqsmsFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportIqsms-post',
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export type TransportIqsmsPost = Static<typeof TransportIqsmsPostSchema>

export const TransportIqsmsPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    iqsmsFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportIqsms-put',
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export type TransportIqsmsPut = Static<typeof TransportIqsmsPutSchema>

export const TransportIqsmsJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    iqsmsFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportIqsms.jsonld-get',
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export type TransportIqsmsJsonldGet = Static<typeof TransportIqsmsJsonldGetSchema>

export const TransportIqsmsJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    iqsmsFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportIqsms.jsonld-post',
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export type TransportIqsmsJsonldPost = Static<typeof TransportIqsmsJsonldPostSchema>

export const TransportIqsmsJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    iqsmsFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Iqsms service.' }),
      Type.Null(),
    ]),
    iqsmsPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Iqsms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportIqsms.jsonld-put',
    description:
      'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
    deprecated: false,
  },
)

export type TransportIqsmsJsonldPut = Static<typeof TransportIqsmsJsonldPutSchema>

export const TransportKazInfoTehGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    kazInfoTehFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    kazInfoTehPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    kazInfoTehUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportKazInfoTeh-get',
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export type TransportKazInfoTehGet = Static<typeof TransportKazInfoTehGetSchema>

export const TransportKazInfoTehPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    kazInfoTehFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    kazInfoTehPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    kazInfoTehUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportKazInfoTeh-post',
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export type TransportKazInfoTehPost = Static<typeof TransportKazInfoTehPostSchema>

export const TransportKazInfoTehPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    kazInfoTehFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    kazInfoTehPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    kazInfoTehUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportKazInfoTeh-put',
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export type TransportKazInfoTehPut = Static<typeof TransportKazInfoTehPutSchema>

export const TransportKazInfoTehJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    kazInfoTehFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    kazInfoTehPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    kazInfoTehUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportKazInfoTeh.jsonld-get',
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export type TransportKazInfoTehJsonldGet = Static<typeof TransportKazInfoTehJsonldGetSchema>

export const TransportKazInfoTehJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    kazInfoTehFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    kazInfoTehPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    kazInfoTehUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportKazInfoTeh.jsonld-post',
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export type TransportKazInfoTehJsonldPost = Static<typeof TransportKazInfoTehJsonldPostSchema>

export const TransportKazInfoTehJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    kazInfoTehFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    kazInfoTehPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the KazInfoTeh service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    kazInfoTehUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the KazInfoTeh service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportKazInfoTeh.jsonld-put',
    description:
      'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
    deprecated: false,
  },
)

export type TransportKazInfoTehJsonldPut = Static<typeof TransportKazInfoTehJsonldPutSchema>

export const TransportLightSmsGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    lightSmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      Type.Null(),
    ]),
    lightSmsPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      Type.Null(),
    ]),
    lightSmsToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLightSms-get',
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export type TransportLightSmsGet = Static<typeof TransportLightSmsGetSchema>

export const TransportLightSmsPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    lightSmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      Type.Null(),
    ]),
    lightSmsPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      Type.Null(),
    ]),
    lightSmsToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLightSms-post',
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export type TransportLightSmsPost = Static<typeof TransportLightSmsPostSchema>

export const TransportLightSmsPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    lightSmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      Type.Null(),
    ]),
    lightSmsPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      Type.Null(),
    ]),
    lightSmsToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLightSms-put',
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export type TransportLightSmsPut = Static<typeof TransportLightSmsPutSchema>

export const TransportLightSmsJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    lightSmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      Type.Null(),
    ]),
    lightSmsPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      Type.Null(),
    ]),
    lightSmsToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLightSms.jsonld-get',
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export type TransportLightSmsJsonldGet = Static<typeof TransportLightSmsJsonldGetSchema>

export const TransportLightSmsJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    lightSmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      Type.Null(),
    ]),
    lightSmsPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      Type.Null(),
    ]),
    lightSmsToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLightSms.jsonld-post',
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export type TransportLightSmsJsonldPost = Static<typeof TransportLightSmsJsonldPostSchema>

export const TransportLightSmsJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    lightSmsLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the LightSMS service.' }),
      Type.Null(),
    ]),
    lightSmsPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the LightSMS service.',
      }),
      Type.Null(),
    ]),
    lightSmsToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the LightSMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLightSms.jsonld-put',
    description:
      'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
    deprecated: false,
  },
)

export type TransportLightSmsJsonldPut = Static<typeof TransportLightSmsJsonldPutSchema>

export const TransportLineNotifyGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    lineNotifyAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    lineNotifyStickerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLineNotify-get',
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export type TransportLineNotifyGet = Static<typeof TransportLineNotifyGetSchema>

export const TransportLineNotifyPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    lineNotifyAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    lineNotifyStickerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLineNotify-post',
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export type TransportLineNotifyPost = Static<typeof TransportLineNotifyPostSchema>

export const TransportLineNotifyPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    lineNotifyAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    lineNotifyStickerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLineNotify-put',
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export type TransportLineNotifyPut = Static<typeof TransportLineNotifyPutSchema>

export const TransportLineNotifyJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    lineNotifyAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    lineNotifyStickerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLineNotify.jsonld-get',
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export type TransportLineNotifyJsonldGet = Static<typeof TransportLineNotifyJsonldGetSchema>

export const TransportLineNotifyJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    lineNotifyAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    lineNotifyStickerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLineNotify.jsonld-post',
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export type TransportLineNotifyJsonldPost = Static<typeof TransportLineNotifyJsonldPostSchema>

export const TransportLineNotifyJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    lineNotifyAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LINE Notify service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    lineNotifyStickerId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    lineNotifyStickerPackageId: Type.Optional(
      Type.Union([
        Type.String({ description: 'The sticker package ID value for the LINE Notify service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLineNotify.jsonld-put',
    description:
      'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
    deprecated: false,
  },
)

export type TransportLineNotifyJsonldPut = Static<typeof TransportLineNotifyJsonldPutSchema>

export const TransportLinkedInGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    linkedInToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    linkedInUserId: Type.Union([
      Type.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLinkedIn-get',
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export type TransportLinkedInGet = Static<typeof TransportLinkedInGetSchema>

export const TransportLinkedInPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    linkedInToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    linkedInUserId: Type.Union([
      Type.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLinkedIn-post',
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export type TransportLinkedInPost = Static<typeof TransportLinkedInPostSchema>

export const TransportLinkedInPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    linkedInToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    linkedInUserId: Type.Union([
      Type.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLinkedIn-put',
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export type TransportLinkedInPut = Static<typeof TransportLinkedInPutSchema>

export const TransportLinkedInJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    linkedInToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    linkedInUserId: Type.Union([
      Type.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLinkedIn.jsonld-get',
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export type TransportLinkedInJsonldGet = Static<typeof TransportLinkedInJsonldGetSchema>

export const TransportLinkedInJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    linkedInToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    linkedInUserId: Type.Union([
      Type.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLinkedIn.jsonld-post',
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export type TransportLinkedInJsonldPost = Static<typeof TransportLinkedInJsonldPostSchema>

export const TransportLinkedInJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    linkedInToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the LinkedIn service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    linkedInUserId: Type.Union([
      Type.String({ maxLength: 255, description: 'The user ID for the LinkedIn service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportLinkedIn.jsonld-put',
    description:
      'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
    deprecated: false,
  },
)

export type TransportLinkedInJsonldPut = Static<typeof TransportLinkedInJsonldPutSchema>

export const TransportMailjetGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mailjetFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      Type.Null(),
    ]),
    mailjetToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMailjet-get',
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export type TransportMailjetGet = Static<typeof TransportMailjetGetSchema>

export const TransportMailjetPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mailjetFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      Type.Null(),
    ]),
    mailjetToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMailjet-post',
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export type TransportMailjetPost = Static<typeof TransportMailjetPostSchema>

export const TransportMailjetPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mailjetFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      Type.Null(),
    ]),
    mailjetToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMailjet-put',
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export type TransportMailjetPut = Static<typeof TransportMailjetPutSchema>

export const TransportMailjetJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mailjetFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      Type.Null(),
    ]),
    mailjetToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMailjet.jsonld-get',
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export type TransportMailjetJsonldGet = Static<typeof TransportMailjetJsonldGetSchema>

export const TransportMailjetJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mailjetFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      Type.Null(),
    ]),
    mailjetToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMailjet.jsonld-post',
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export type TransportMailjetJsonldPost = Static<typeof TransportMailjetJsonldPostSchema>

export const TransportMailjetJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mailjetFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The alphanumeric sender ID for the MailJet service.',
      }),
      Type.Null(),
    ]),
    mailjetToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The SMS auth token for the MailJet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMailjet.jsonld-put',
    description:
      'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
    deprecated: false,
  },
)

export type TransportMailjetJsonldPut = Static<typeof TransportMailjetJsonldPutSchema>

export const TransportMastodonGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mastodonAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mastodonHost: Type.Union([
      Type.String({
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMastodon-get',
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export type TransportMastodonGet = Static<typeof TransportMastodonGetSchema>

export const TransportMastodonPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mastodonAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mastodonHost: Type.Union([
      Type.String({
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMastodon-post',
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export type TransportMastodonPost = Static<typeof TransportMastodonPostSchema>

export const TransportMastodonPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mastodonAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mastodonHost: Type.Union([
      Type.String({
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMastodon-put',
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export type TransportMastodonPut = Static<typeof TransportMastodonPutSchema>

export const TransportMastodonJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mastodonAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mastodonHost: Type.Union([
      Type.String({
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMastodon.jsonld-get',
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export type TransportMastodonJsonldGet = Static<typeof TransportMastodonJsonldGetSchema>

export const TransportMastodonJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mastodonAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mastodonHost: Type.Union([
      Type.String({
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMastodon.jsonld-post',
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export type TransportMastodonJsonldPost = Static<typeof TransportMastodonJsonldPostSchema>

export const TransportMastodonJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mastodonAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mastodon service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mastodonHost: Type.Union([
      Type.String({
        description: 'The host name for the Mastodon service (omit the "https://" part).',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMastodon.jsonld-put',
    description:
      'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
    deprecated: false,
  },
)

export type TransportMastodonJsonldPut = Static<typeof TransportMastodonJsonldPutSchema>

export const TransportMattermostGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mattermostAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mattermostChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      Type.Null(),
    ]),
    mattermostHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      Type.Null(),
    ]),
    mattermostPath: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional path for the Mattermost service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMattermost-get',
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export type TransportMattermostGet = Static<typeof TransportMattermostGetSchema>

export const TransportMattermostPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mattermostAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mattermostChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      Type.Null(),
    ]),
    mattermostHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      Type.Null(),
    ]),
    mattermostPath: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional path for the Mattermost service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMattermost-post',
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export type TransportMattermostPost = Static<typeof TransportMattermostPostSchema>

export const TransportMattermostPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mattermostAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mattermostChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      Type.Null(),
    ]),
    mattermostHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      Type.Null(),
    ]),
    mattermostPath: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional path for the Mattermost service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMattermost-put',
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export type TransportMattermostPut = Static<typeof TransportMattermostPutSchema>

export const TransportMattermostJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mattermostAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mattermostChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      Type.Null(),
    ]),
    mattermostHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      Type.Null(),
    ]),
    mattermostPath: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional path for the Mattermost service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMattermost.jsonld-get',
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export type TransportMattermostJsonldGet = Static<typeof TransportMattermostJsonldGetSchema>

export const TransportMattermostJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mattermostAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mattermostChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      Type.Null(),
    ]),
    mattermostHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      Type.Null(),
    ]),
    mattermostPath: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional path for the Mattermost service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMattermost.jsonld-post',
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export type TransportMattermostJsonldPost = Static<typeof TransportMattermostJsonldPostSchema>

export const TransportMattermostJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mattermostAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mattermost service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mattermostChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The default channel ID for the Mattermost service.',
      }),
      Type.Null(),
    ]),
    mattermostHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Mattermost service.' }),
      Type.Null(),
    ]),
    mattermostPath: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional path for the Mattermost service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMattermost.jsonld-put',
    description:
      'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
    deprecated: false,
  },
)

export type TransportMattermostJsonldPut = Static<typeof TransportMattermostJsonldPutSchema>

export const TransportMercureGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mercureHubJwtToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mercureHubUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          maxLength: 255,
          description: 'The URL for the hub for the Mercure service.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    mercureTopic: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMercure-get',
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export type TransportMercureGet = Static<typeof TransportMercureGetSchema>

export const TransportMercurePostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mercureHubJwtToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mercureHubUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          maxLength: 255,
          description: 'The URL for the hub for the Mercure service.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    mercureTopic: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMercure-post',
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export type TransportMercurePost = Static<typeof TransportMercurePostSchema>

export const TransportMercurePutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mercureHubJwtToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mercureHubUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          maxLength: 255,
          description: 'The URL for the hub for the Mercure service.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    mercureTopic: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMercure-put',
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export type TransportMercurePut = Static<typeof TransportMercurePutSchema>

export const TransportMercureJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mercureHubJwtToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mercureHubUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          maxLength: 255,
          description: 'The URL for the hub for the Mercure service.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    mercureTopic: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMercure.jsonld-get',
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export type TransportMercureJsonldGet = Static<typeof TransportMercureJsonldGetSchema>

export const TransportMercureJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mercureHubJwtToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mercureHubUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          maxLength: 255,
          description: 'The URL for the hub for the Mercure service.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    mercureTopic: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMercure.jsonld-post',
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export type TransportMercureJsonldPost = Static<typeof TransportMercureJsonldPostSchema>

export const TransportMercureJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mercureHubJwtToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The JWT token for the hub for the Mercure service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mercureHubUrl: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          maxLength: 255,
          description: 'The URL for the hub for the Mercure service.',
          externalDocs: { url: 'https://schema.org/url' },
        }),
        Type.Null(),
      ]),
    ),
    mercureTopic: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional topic for the Mercure service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMercure.jsonld-put',
    description:
      'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
    deprecated: false,
  },
)

export type TransportMercureJsonldPut = Static<typeof TransportMercureJsonldPutSchema>

export const TransportMessageBirdGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    messageBirdFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      Type.Null(),
    ]),
    messageBirdToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageBird-get',
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export type TransportMessageBirdGet = Static<typeof TransportMessageBirdGetSchema>

export const TransportMessageBirdPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    messageBirdFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      Type.Null(),
    ]),
    messageBirdToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageBird-post',
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export type TransportMessageBirdPost = Static<typeof TransportMessageBirdPostSchema>

export const TransportMessageBirdPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    messageBirdFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      Type.Null(),
    ]),
    messageBirdToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageBird-put',
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export type TransportMessageBirdPut = Static<typeof TransportMessageBirdPutSchema>

export const TransportMessageBirdJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    messageBirdFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      Type.Null(),
    ]),
    messageBirdToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageBird.jsonld-get',
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export type TransportMessageBirdJsonldGet = Static<typeof TransportMessageBirdJsonldGetSchema>

export const TransportMessageBirdJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    messageBirdFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      Type.Null(),
    ]),
    messageBirdToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageBird.jsonld-post',
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export type TransportMessageBirdJsonldPost = Static<typeof TransportMessageBirdJsonldPostSchema>

export const TransportMessageBirdJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    messageBirdFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the MessageBird service.' }),
      Type.Null(),
    ]),
    messageBirdToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the MessageBird service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageBird.jsonld-put',
    description:
      'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
    deprecated: false,
  },
)

export type TransportMessageBirdJsonldPut = Static<typeof TransportMessageBirdJsonldPutSchema>

export const TransportMessageMediaGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    messageMediaApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      Type.Null(),
    ]),
    messageMediaApiSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    messageMediaFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageMedia-get',
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export type TransportMessageMediaGet = Static<typeof TransportMessageMediaGetSchema>

export const TransportMessageMediaPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    messageMediaApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      Type.Null(),
    ]),
    messageMediaApiSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    messageMediaFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageMedia-post',
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export type TransportMessageMediaPost = Static<typeof TransportMessageMediaPostSchema>

export const TransportMessageMediaPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    messageMediaApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      Type.Null(),
    ]),
    messageMediaApiSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    messageMediaFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageMedia-put',
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export type TransportMessageMediaPut = Static<typeof TransportMessageMediaPutSchema>

export const TransportMessageMediaJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    messageMediaApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      Type.Null(),
    ]),
    messageMediaApiSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    messageMediaFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageMedia.jsonld-get',
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export type TransportMessageMediaJsonldGet = Static<typeof TransportMessageMediaJsonldGetSchema>

export const TransportMessageMediaJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    messageMediaApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      Type.Null(),
    ]),
    messageMediaApiSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    messageMediaFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageMedia.jsonld-post',
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export type TransportMessageMediaJsonldPost = Static<typeof TransportMessageMediaJsonldPostSchema>

export const TransportMessageMediaJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    messageMediaApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the MessageMedia service.' }),
      Type.Null(),
    ]),
    messageMediaApiSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API secret for the MessageMedia service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    messageMediaFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional registered sender ID for the MessageMedia service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMessageMedia.jsonld-put',
    description:
      'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
    deprecated: false,
  },
)

export type TransportMessageMediaJsonldPut = Static<typeof TransportMessageMediaJsonldPutSchema>

export const TransportMicrosoftTeamsGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    microsoftTeamsPath: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMicrosoftTeams-get',
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export type TransportMicrosoftTeamsGet = Static<typeof TransportMicrosoftTeamsGetSchema>

export const TransportMicrosoftTeamsPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    microsoftTeamsPath: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMicrosoftTeams-post',
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export type TransportMicrosoftTeamsPost = Static<typeof TransportMicrosoftTeamsPostSchema>

export const TransportMicrosoftTeamsPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    microsoftTeamsPath: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMicrosoftTeams-put',
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export type TransportMicrosoftTeamsPut = Static<typeof TransportMicrosoftTeamsPutSchema>

export const TransportMicrosoftTeamsJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    microsoftTeamsPath: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMicrosoftTeams.jsonld-get',
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export type TransportMicrosoftTeamsJsonldGet = Static<typeof TransportMicrosoftTeamsJsonldGetSchema>

export const TransportMicrosoftTeamsJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    microsoftTeamsPath: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMicrosoftTeams.jsonld-post',
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export type TransportMicrosoftTeamsJsonldPost = Static<
  typeof TransportMicrosoftTeamsJsonldPostSchema
>

export const TransportMicrosoftTeamsJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    microsoftTeamsPath: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMicrosoftTeams.jsonld-put',
    description:
      'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
    deprecated: false,
  },
)

export type TransportMicrosoftTeamsJsonldPut = Static<typeof TransportMicrosoftTeamsJsonldPutSchema>

export const TransportMobytGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mobytAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mobytFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      Type.Null(),
    ]),
    mobytTypeQuality: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      Type.Null(),
    ]),
    mobytUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMobyt-get',
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export type TransportMobytGet = Static<typeof TransportMobytGetSchema>

export const TransportMobytPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mobytAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mobytFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      Type.Null(),
    ]),
    mobytTypeQuality: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      Type.Null(),
    ]),
    mobytUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMobyt-post',
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export type TransportMobytPost = Static<typeof TransportMobytPostSchema>

export const TransportMobytPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mobytAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mobytFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      Type.Null(),
    ]),
    mobytTypeQuality: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      Type.Null(),
    ]),
    mobytUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMobyt-put',
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export type TransportMobytPut = Static<typeof TransportMobytPutSchema>

export const TransportMobytJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mobytAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mobytFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      Type.Null(),
    ]),
    mobytTypeQuality: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      Type.Null(),
    ]),
    mobytUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMobyt.jsonld-get',
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export type TransportMobytJsonldGet = Static<typeof TransportMobytJsonldGetSchema>

export const TransportMobytJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mobytAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mobytFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      Type.Null(),
    ]),
    mobytTypeQuality: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      Type.Null(),
    ]),
    mobytUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMobyt.jsonld-post',
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export type TransportMobytJsonldPost = Static<typeof TransportMobytJsonldPostSchema>

export const TransportMobytJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    mobytAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Mobyt service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    mobytFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Mobyt service.' }),
      Type.Null(),
    ]),
    mobytTypeQuality: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The quality of your message: 'N' for high, 'L' for medium, 'LL' for low, for the Mobyt service.",
      }),
      Type.Null(),
    ]),
    mobytUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Mobyt service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportMobyt.jsonld-put',
    description:
      'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
    deprecated: false,
  },
)

export type TransportMobytJsonldPut = Static<typeof TransportMobytJsonldPutSchema>

export const TransportOctopushGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    octopushApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    octopushFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      Type.Null(),
    ]),
    octopushType: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      Type.Null(),
    ]),
    octopushUserLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The user login (email) for the Octopush service.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOctopush-get',
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export type TransportOctopushGet = Static<typeof TransportOctopushGetSchema>

export const TransportOctopushPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    octopushApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    octopushFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      Type.Null(),
    ]),
    octopushType: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      Type.Null(),
    ]),
    octopushUserLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The user login (email) for the Octopush service.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOctopush-post',
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export type TransportOctopushPost = Static<typeof TransportOctopushPostSchema>

export const TransportOctopushPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    octopushApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    octopushFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      Type.Null(),
    ]),
    octopushType: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      Type.Null(),
    ]),
    octopushUserLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The user login (email) for the Octopush service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOctopush-put',
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export type TransportOctopushPut = Static<typeof TransportOctopushPutSchema>

export const TransportOctopushJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    octopushApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    octopushFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      Type.Null(),
    ]),
    octopushType: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      Type.Null(),
    ]),
    octopushUserLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The user login (email) for the Octopush service.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOctopush.jsonld-get',
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export type TransportOctopushJsonldGet = Static<typeof TransportOctopushJsonldGetSchema>

export const TransportOctopushJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    octopushApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    octopushFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      Type.Null(),
    ]),
    octopushType: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      Type.Null(),
    ]),
    octopushUserLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The user login (email) for the Octopush service.',
      }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOctopush.jsonld-post',
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export type TransportOctopushJsonldPost = Static<typeof TransportOctopushJsonldPostSchema>

export const TransportOctopushJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    octopushApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Octopush service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    octopushFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Octopush service.' }),
      Type.Null(),
    ]),
    octopushType: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          "The SMS type ('XXX' = SMS LowCost; 'FR' = SMS Premium; 'WWW' = SMS World) for the Octopush service.",
      }),
      Type.Null(),
    ]),
    octopushUserLogin: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The user login (email) for the Octopush service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOctopush.jsonld-put',
    description:
      'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
    deprecated: false,
  },
)

export type TransportOctopushJsonldPut = Static<typeof TransportOctopushJsonldPutSchema>

export const TransportOneSignalGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    oneSignalApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    oneSignalAppId: Type.Union([
      Type.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      Type.Null(),
    ]),
    oneSignalDefaultRecipientId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOneSignal-get',
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export type TransportOneSignalGet = Static<typeof TransportOneSignalGetSchema>

export const TransportOneSignalPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    oneSignalApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    oneSignalAppId: Type.Union([
      Type.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      Type.Null(),
    ]),
    oneSignalDefaultRecipientId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOneSignal-post',
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export type TransportOneSignalPost = Static<typeof TransportOneSignalPostSchema>

export const TransportOneSignalPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    oneSignalApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    oneSignalAppId: Type.Union([
      Type.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      Type.Null(),
    ]),
    oneSignalDefaultRecipientId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOneSignal-put',
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export type TransportOneSignalPut = Static<typeof TransportOneSignalPutSchema>

export const TransportOneSignalJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    oneSignalApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    oneSignalAppId: Type.Union([
      Type.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      Type.Null(),
    ]),
    oneSignalDefaultRecipientId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOneSignal.jsonld-get',
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export type TransportOneSignalJsonldGet = Static<typeof TransportOneSignalJsonldGetSchema>

export const TransportOneSignalJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    oneSignalApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    oneSignalAppId: Type.Union([
      Type.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      Type.Null(),
    ]),
    oneSignalDefaultRecipientId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOneSignal.jsonld-post',
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export type TransportOneSignalJsonldPost = Static<typeof TransportOneSignalJsonldPostSchema>

export const TransportOneSignalJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    oneSignalApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API (auth) key for the One Signal service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    oneSignalAppId: Type.Union([
      Type.String({ maxLength: 255, description: 'The App ID for the One Signal service.' }),
      Type.Null(),
    ]),
    oneSignalDefaultRecipientId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional default recipient ID for the One Signal service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOneSignal.jsonld-put',
    description:
      'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
    deprecated: false,
  },
)

export type TransportOneSignalJsonldPut = Static<typeof TransportOneSignalJsonldPutSchema>

export const TransportOpsgenieGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    opsgenieAlias: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    opsgenieEntity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieNote: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgeniePriority: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieUser: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOpsgenie-get',
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export type TransportOpsgenieGet = Static<typeof TransportOpsgenieGetSchema>

export const TransportOpsgeniePostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    opsgenieAlias: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    opsgenieEntity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieNote: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgeniePriority: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieUser: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOpsgenie-post',
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export type TransportOpsgeniePost = Static<typeof TransportOpsgeniePostSchema>

export const TransportOpsgeniePutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    opsgenieAlias: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    opsgenieEntity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieNote: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgeniePriority: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieUser: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOpsgenie-put',
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export type TransportOpsgeniePut = Static<typeof TransportOpsgeniePutSchema>

export const TransportOpsgenieJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    opsgenieAlias: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    opsgenieEntity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieNote: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgeniePriority: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieUser: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOpsgenie.jsonld-get',
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export type TransportOpsgenieJsonldGet = Static<typeof TransportOpsgenieJsonldGetSchema>

export const TransportOpsgenieJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    opsgenieAlias: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    opsgenieEntity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieNote: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgeniePriority: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieUser: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOpsgenie.jsonld-post',
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export type TransportOpsgenieJsonldPost = Static<typeof TransportOpsgenieJsonldPostSchema>

export const TransportOpsgenieJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    opsgenieAlias: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The alias for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Opsgenie service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    opsgenieEntity: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The entity for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieNote: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The note for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgeniePriority: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The priority for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    opsgenieUser: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The user for the Opsgenie service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOpsgenie.jsonld-put',
    description:
      'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
    deprecated: false,
  },
)

export type TransportOpsgenieJsonldPut = Static<typeof TransportOpsgenieJsonldPutSchema>

export const TransportOrangeSmsGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    orangeSmsClientId: Type.Union([
      Type.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      Type.Null(),
    ]),
    orangeSmsClientSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    orangeSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      Type.Null(),
    ]),
    orangeSmsSenderName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOrangeSms-get',
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export type TransportOrangeSmsGet = Static<typeof TransportOrangeSmsGetSchema>

export const TransportOrangeSmsPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    orangeSmsClientId: Type.Union([
      Type.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      Type.Null(),
    ]),
    orangeSmsClientSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    orangeSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      Type.Null(),
    ]),
    orangeSmsSenderName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOrangeSms-post',
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export type TransportOrangeSmsPost = Static<typeof TransportOrangeSmsPostSchema>

export const TransportOrangeSmsPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    orangeSmsClientId: Type.Union([
      Type.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      Type.Null(),
    ]),
    orangeSmsClientSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    orangeSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      Type.Null(),
    ]),
    orangeSmsSenderName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOrangeSms-put',
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export type TransportOrangeSmsPut = Static<typeof TransportOrangeSmsPutSchema>

export const TransportOrangeSmsJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    orangeSmsClientId: Type.Union([
      Type.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      Type.Null(),
    ]),
    orangeSmsClientSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    orangeSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      Type.Null(),
    ]),
    orangeSmsSenderName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOrangeSms.jsonld-get',
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export type TransportOrangeSmsJsonldGet = Static<typeof TransportOrangeSmsJsonldGetSchema>

export const TransportOrangeSmsJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    orangeSmsClientId: Type.Union([
      Type.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      Type.Null(),
    ]),
    orangeSmsClientSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    orangeSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      Type.Null(),
    ]),
    orangeSmsSenderName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOrangeSms.jsonld-post',
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export type TransportOrangeSmsJsonldPost = Static<typeof TransportOrangeSmsJsonldPostSchema>

export const TransportOrangeSmsJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    orangeSmsClientId: Type.Union([
      Type.String({ maxLength: 255, description: 'The app client ID for the Orange SMS service.' }),
      Type.Null(),
    ]),
    orangeSmsClientSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description:
          'The app client secret for the Orange SMS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    orangeSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Orange SMS service.',
      }),
      Type.Null(),
    ]),
    orangeSmsSenderName: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the Orange SMS service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOrangeSms.jsonld-put',
    description:
      'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
    deprecated: false,
  },
)

export type TransportOrangeSmsJsonldPut = Static<typeof TransportOrangeSmsJsonldPutSchema>

export const TransportOvhCloudGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudApplicationKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudApplicationSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ovhCloudConsumerKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudSender: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional sender for the OVHcloud service.',
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudServiceName: Type.Union([
      Type.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOvhCloud-get',
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export type TransportOvhCloudGet = Static<typeof TransportOvhCloudGetSchema>

export const TransportOvhCloudPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudApplicationKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudApplicationSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ovhCloudConsumerKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudSender: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional sender for the OVHcloud service.',
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudServiceName: Type.Union([
      Type.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOvhCloud-post',
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export type TransportOvhCloudPost = Static<typeof TransportOvhCloudPostSchema>

export const TransportOvhCloudPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudApplicationKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudApplicationSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ovhCloudConsumerKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudSender: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional sender for the OVHcloud service.',
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudServiceName: Type.Union([
      Type.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOvhCloud-put',
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export type TransportOvhCloudPut = Static<typeof TransportOvhCloudPutSchema>

export const TransportOvhCloudJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudApplicationKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudApplicationSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ovhCloudConsumerKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudSender: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional sender for the OVHcloud service.',
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudServiceName: Type.Union([
      Type.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOvhCloud.jsonld-get',
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export type TransportOvhCloudJsonldGet = Static<typeof TransportOvhCloudJsonldGetSchema>

export const TransportOvhCloudJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudApplicationKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudApplicationSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ovhCloudConsumerKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudSender: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional sender for the OVHcloud service.',
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudServiceName: Type.Union([
      Type.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOvhCloud.jsonld-post',
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export type TransportOvhCloudJsonldPost = Static<typeof TransportOvhCloudJsonldPostSchema>

export const TransportOvhCloudJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudApplicationKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The application key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudApplicationSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The application secret for the OVHcloud service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ovhCloudConsumerKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The consumer key for the OVHcloud service.' }),
      Type.Null(),
    ]),
    ovhCloudSender: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The optional sender for the OVHcloud service.',
        }),
        Type.Null(),
      ]),
    ),
    ovhCloudServiceName: Type.Union([
      Type.String({ maxLength: 255, description: 'The service name for the OVHcloud service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportOvhCloud.jsonld-put',
    description:
      'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
    deprecated: false,
  },
)

export type TransportOvhCloudJsonldPut = Static<typeof TransportOvhCloudJsonldPutSchema>

export const TransportPagerDutyGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerDutyDedupKey: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        Type.Null(),
      ]),
    ),
    pagerDutyEventAction: Type.Union([
      Type.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      Type.Null(),
    ]),
    pagerDutyPayloadClass: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload class for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload group for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload source for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyRoutingKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerDuty-get',
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export type TransportPagerDutyGet = Static<typeof TransportPagerDutyGetSchema>

export const TransportPagerDutyPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerDutyDedupKey: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        Type.Null(),
      ]),
    ),
    pagerDutyEventAction: Type.Union([
      Type.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      Type.Null(),
    ]),
    pagerDutyPayloadClass: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload class for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload group for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload source for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyRoutingKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerDuty-post',
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export type TransportPagerDutyPost = Static<typeof TransportPagerDutyPostSchema>

export const TransportPagerDutyPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerDutyDedupKey: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        Type.Null(),
      ]),
    ),
    pagerDutyEventAction: Type.Union([
      Type.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      Type.Null(),
    ]),
    pagerDutyPayloadClass: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload class for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload group for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload source for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyRoutingKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerDuty-put',
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export type TransportPagerDutyPut = Static<typeof TransportPagerDutyPutSchema>

export const TransportPagerDutyJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerDutyDedupKey: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        Type.Null(),
      ]),
    ),
    pagerDutyEventAction: Type.Union([
      Type.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      Type.Null(),
    ]),
    pagerDutyPayloadClass: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload class for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload group for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload source for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyRoutingKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerDuty.jsonld-get',
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export type TransportPagerDutyJsonldGet = Static<typeof TransportPagerDutyJsonldGetSchema>

export const TransportPagerDutyJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerDutyDedupKey: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        Type.Null(),
      ]),
    ),
    pagerDutyEventAction: Type.Union([
      Type.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      Type.Null(),
    ]),
    pagerDutyPayloadClass: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload class for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload group for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload source for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyRoutingKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerDuty.jsonld-post',
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export type TransportPagerDutyJsonldPost = Static<typeof TransportPagerDutyJsonldPostSchema>

export const TransportPagerDutyJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Pager Duty service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerDutyDedupKey: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The dedup key for the Pager Duty service.' }),
        Type.Null(),
      ]),
    ),
    pagerDutyEventAction: Type.Union([
      Type.String({ maxLength: 255, description: 'The event action for the Pager Duty service.' }),
      Type.Null(),
    ]),
    pagerDutyPayloadClass: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload class for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadComponent: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload component for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadGroup: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload group for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSeverity: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload severity for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyPayloadSource: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The payload source for the Pager Duty service.',
        }),
        Type.Null(),
      ]),
    ),
    pagerDutyRoutingKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The routing key for the Pager Duty service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerDuty.jsonld-put',
    description:
      'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
    deprecated: false,
  },
)

export type TransportPagerDutyJsonldPut = Static<typeof TransportPagerDutyJsonldPutSchema>

export const TransportPagerTreeGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerTreeAccountUserId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeRouterId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeTeamId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeUrgency: Type.Union([
      Type.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerTree-get',
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export type TransportPagerTreeGet = Static<typeof TransportPagerTreeGetSchema>

export const TransportPagerTreePostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerTreeAccountUserId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeRouterId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeTeamId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeUrgency: Type.Union([
      Type.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerTree-post',
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export type TransportPagerTreePost = Static<typeof TransportPagerTreePostSchema>

export const TransportPagerTreePutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerTreeAccountUserId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeRouterId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeTeamId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeUrgency: Type.Union([
      Type.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerTree-put',
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export type TransportPagerTreePut = Static<typeof TransportPagerTreePutSchema>

export const TransportPagerTreeJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerTreeAccountUserId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeRouterId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeTeamId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeUrgency: Type.Union([
      Type.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerTree.jsonld-get',
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export type TransportPagerTreeJsonldGet = Static<typeof TransportPagerTreeJsonldGetSchema>

export const TransportPagerTreeJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerTreeAccountUserId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeRouterId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeTeamId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeUrgency: Type.Union([
      Type.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      Type.Null(),
    ]),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerTree.jsonld-post',
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export type TransportPagerTreeJsonldPost = Static<typeof TransportPagerTreeJsonldPostSchema>

export const TransportPagerTreeJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pager Tree service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pagerTreeAccountUserId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The account user ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeRouterId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The router ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeTeamId: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description:
            'The team ID for the Pager Tree service. (Must supply either team ID, router ID or account user ID.)',
        }),
        Type.Null(),
      ]),
    ),
    pagerTreeUrgency: Type.Union([
      Type.String({ maxLength: 255, description: 'The urgency for the Pager Tree service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPagerTree.jsonld-put',
    description:
      'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
    deprecated: false,
  },
)

export type TransportPagerTreeJsonldPut = Static<typeof TransportPagerTreeJsonldPutSchema>

export const TransportPlivoGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    plivoAuthId: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      Type.Null(),
    ]),
    plivoAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    plivoFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      Type.Null(),
    ]),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPlivo-get',
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export type TransportPlivoGet = Static<typeof TransportPlivoGetSchema>

export const TransportPlivoPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    plivoAuthId: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      Type.Null(),
    ]),
    plivoAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    plivoFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPlivo-post',
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export type TransportPlivoPost = Static<typeof TransportPlivoPostSchema>

export const TransportPlivoPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    plivoAuthId: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      Type.Null(),
    ]),
    plivoAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    plivoFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPlivo-put',
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export type TransportPlivoPut = Static<typeof TransportPlivoPutSchema>

export const TransportPlivoJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    plivoAuthId: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      Type.Null(),
    ]),
    plivoAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    plivoFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      Type.Null(),
    ]),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPlivo.jsonld-get',
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export type TransportPlivoJsonldGet = Static<typeof TransportPlivoJsonldGetSchema>

export const TransportPlivoJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    plivoAuthId: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      Type.Null(),
    ]),
    plivoAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    plivoFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPlivo.jsonld-post',
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export type TransportPlivoJsonldPost = Static<typeof TransportPlivoJsonldPostSchema>

export const TransportPlivoJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    plivoAuthId: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth ID for the Plivo service.' }),
      Type.Null(),
    ]),
    plivoAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Plivo service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    plivoFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Plivo service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPlivo.jsonld-put',
    description:
      'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
    deprecated: false,
  },
)

export type TransportPlivoJsonldPut = Static<typeof TransportPlivoJsonldPutSchema>

export const TransportPushbulletGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushbulletAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushbulletEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description: 'The recipient email for the Pushbullet service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushbullet-get',
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export type TransportPushbulletGet = Static<typeof TransportPushbulletGetSchema>

export const TransportPushbulletPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushbulletAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushbulletEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description: 'The recipient email for the Pushbullet service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushbullet-post',
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export type TransportPushbulletPost = Static<typeof TransportPushbulletPostSchema>

export const TransportPushbulletPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pushbulletAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushbulletEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description: 'The recipient email for the Pushbullet service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushbullet-put',
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export type TransportPushbulletPut = Static<typeof TransportPushbulletPutSchema>

export const TransportPushbulletJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushbulletAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushbulletEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description: 'The recipient email for the Pushbullet service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushbullet.jsonld-get',
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export type TransportPushbulletJsonldGet = Static<typeof TransportPushbulletJsonldGetSchema>

export const TransportPushbulletJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushbulletAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushbulletEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description: 'The recipient email for the Pushbullet service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushbullet.jsonld-post',
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export type TransportPushbulletJsonldPost = Static<typeof TransportPushbulletJsonldPostSchema>

export const TransportPushbulletJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pushbulletAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Pushbullet service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushbulletEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 255,
          description: 'The recipient email for the Pushbullet service.',
          externalDocs: { url: 'https://schema.org/email' },
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushbullet.jsonld-put',
    description:
      'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
    deprecated: false,
  },
)

export type TransportPushbulletJsonldPut = Static<typeof TransportPushbulletJsonldPutSchema>

export const TransportPushoverGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushoverAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushoverUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      Type.Null(),
    ]),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushover-get',
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export type TransportPushoverGet = Static<typeof TransportPushoverGetSchema>

export const TransportPushoverPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushoverAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushoverUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushover-post',
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export type TransportPushoverPost = Static<typeof TransportPushoverPostSchema>

export const TransportPushoverPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pushoverAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushoverUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushover-put',
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export type TransportPushoverPut = Static<typeof TransportPushoverPutSchema>

export const TransportPushoverJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushoverAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushoverUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      Type.Null(),
    ]),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushover.jsonld-get',
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export type TransportPushoverJsonldGet = Static<typeof TransportPushoverJsonldGetSchema>

export const TransportPushoverJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushoverAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushoverUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushover.jsonld-post',
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export type TransportPushoverJsonldPost = Static<typeof TransportPushoverJsonldPostSchema>

export const TransportPushoverJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pushoverAppToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The app token for the Pushover service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushoverUserKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The user key for the Pushover service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushover.jsonld-put',
    description:
      'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
    deprecated: false,
  },
)

export type TransportPushoverJsonldPut = Static<typeof TransportPushoverJsonldPutSchema>

export const TransportPushyGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushyApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushyTo: Type.Union([
      Type.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      Type.Null(),
    ]),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushy-get',
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export type TransportPushyGet = Static<typeof TransportPushyGetSchema>

export const TransportPushyPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushyApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushyTo: Type.Union([
      Type.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushy-post',
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export type TransportPushyPost = Static<typeof TransportPushyPostSchema>

export const TransportPushyPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pushyApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushyTo: Type.Union([
      Type.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushy-put',
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export type TransportPushyPut = Static<typeof TransportPushyPutSchema>

export const TransportPushyJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushyApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushyTo: Type.Union([
      Type.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      Type.Null(),
    ]),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushy.jsonld-get',
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export type TransportPushyJsonldGet = Static<typeof TransportPushyJsonldGetSchema>

export const TransportPushyJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    pushyApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushyTo: Type.Union([
      Type.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushy.jsonld-post',
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export type TransportPushyJsonldPost = Static<typeof TransportPushyJsonldPostSchema>

export const TransportPushyJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    pushyApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Pushy service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    pushyTo: Type.Union([
      Type.String({ maxLength: 255, description: 'The recipient ID for the Pushy service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportPushy.jsonld-put',
    description:
      'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
    deprecated: false,
  },
)

export type TransportPushyJsonldPut = Static<typeof TransportPushyJsonldPutSchema>

export const TransportRingCentralGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    ringCentralApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ringCentralFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender value for the Ring Central service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRingCentral-get',
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export type TransportRingCentralGet = Static<typeof TransportRingCentralGetSchema>

export const TransportRingCentralPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    ringCentralApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ringCentralFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender value for the Ring Central service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRingCentral-post',
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export type TransportRingCentralPost = Static<typeof TransportRingCentralPostSchema>

export const TransportRingCentralPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    ringCentralApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ringCentralFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender value for the Ring Central service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRingCentral-put',
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export type TransportRingCentralPut = Static<typeof TransportRingCentralPutSchema>

export const TransportRingCentralJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    ringCentralApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ringCentralFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender value for the Ring Central service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRingCentral.jsonld-get',
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export type TransportRingCentralJsonldGet = Static<typeof TransportRingCentralJsonldGetSchema>

export const TransportRingCentralJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    ringCentralApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ringCentralFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender value for the Ring Central service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRingCentral.jsonld-post',
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export type TransportRingCentralJsonldPost = Static<typeof TransportRingCentralJsonldPostSchema>

export const TransportRingCentralJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    ringCentralApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Ring Central service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    ringCentralFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender value for the Ring Central service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRingCentral.jsonld-put',
    description:
      'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
    deprecated: false,
  },
)

export type TransportRingCentralJsonldPut = Static<typeof TransportRingCentralJsonldPutSchema>

export const TransportRocketChatGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    rocketChatChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      Type.Null(),
    ]),
    rocketChatToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRocketChat-get',
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export type TransportRocketChatGet = Static<typeof TransportRocketChatGetSchema>

export const TransportRocketChatPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    rocketChatChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      Type.Null(),
    ]),
    rocketChatToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRocketChat-post',
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export type TransportRocketChatPost = Static<typeof TransportRocketChatPostSchema>

export const TransportRocketChatPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    rocketChatChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      Type.Null(),
    ]),
    rocketChatToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRocketChat-put',
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export type TransportRocketChatPut = Static<typeof TransportRocketChatPutSchema>

export const TransportRocketChatJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    rocketChatChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      Type.Null(),
    ]),
    rocketChatToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRocketChat.jsonld-get',
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export type TransportRocketChatJsonldGet = Static<typeof TransportRocketChatJsonldGetSchema>

export const TransportRocketChatJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    rocketChatChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      Type.Null(),
    ]),
    rocketChatToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRocketChat.jsonld-post',
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export type TransportRocketChatJsonldPost = Static<typeof TransportRocketChatJsonldPostSchema>

export const TransportRocketChatJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    rocketChatChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Rocket Chat service.' }),
      Type.Null(),
    ]),
    rocketChatToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Rocket Chat service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportRocketChat.jsonld-put',
    description:
      'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
    deprecated: false,
  },
)

export type TransportRocketChatJsonldPut = Static<typeof TransportRocketChatJsonldPutSchema>

export const TransportSendberryGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    sendberryAuthKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      Type.Null(),
    ]),
    sendberryFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      Type.Null(),
    ]),
    sendberryPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendberryUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendberry-get',
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export type TransportSendberryGet = Static<typeof TransportSendberryGetSchema>

export const TransportSendberryPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sendberryAuthKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      Type.Null(),
    ]),
    sendberryFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      Type.Null(),
    ]),
    sendberryPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendberryUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendberry-post',
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export type TransportSendberryPost = Static<typeof TransportSendberryPostSchema>

export const TransportSendberryPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    sendberryAuthKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      Type.Null(),
    ]),
    sendberryFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      Type.Null(),
    ]),
    sendberryPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendberryUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendberry-put',
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export type TransportSendberryPut = Static<typeof TransportSendberryPutSchema>

export const TransportSendberryJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    sendberryAuthKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      Type.Null(),
    ]),
    sendberryFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      Type.Null(),
    ]),
    sendberryPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendberryUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendberry.jsonld-get',
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export type TransportSendberryJsonldGet = Static<typeof TransportSendberryJsonldGetSchema>

export const TransportSendberryJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sendberryAuthKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      Type.Null(),
    ]),
    sendberryFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      Type.Null(),
    ]),
    sendberryPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendberryUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendberry.jsonld-post',
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export type TransportSendberryJsonldPost = Static<typeof TransportSendberryJsonldPostSchema>

export const TransportSendberryJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    sendberryAuthKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The auth key for the Sendberry service.' }),
      Type.Null(),
    ]),
    sendberryFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender name or phone number for the Sendberry service.',
      }),
      Type.Null(),
    ]),
    sendberryPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The password for the Sendberry service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendberryUsername: Type.Union([
      Type.String({ maxLength: 255, description: 'The username for the Sendberry service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendberry.jsonld-put',
    description:
      'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
    deprecated: false,
  },
)

export type TransportSendberryJsonldPut = Static<typeof TransportSendberryJsonldPutSchema>

export const TransportSendinblueGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    sendinblueApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendinblueSenderPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendinblue-get',
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export type TransportSendinblueGet = Static<typeof TransportSendinblueGetSchema>

export const TransportSendinbluePostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sendinblueApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendinblueSenderPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendinblue-post',
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export type TransportSendinbluePost = Static<typeof TransportSendinbluePostSchema>

export const TransportSendinbluePutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    sendinblueApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendinblueSenderPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendinblue-put',
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export type TransportSendinbluePut = Static<typeof TransportSendinbluePutSchema>

export const TransportSendinblueJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    sendinblueApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendinblueSenderPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendinblue.jsonld-get',
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export type TransportSendinblueJsonldGet = Static<typeof TransportSendinblueJsonldGetSchema>

export const TransportSendinblueJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sendinblueApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendinblueSenderPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendinblue.jsonld-post',
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export type TransportSendinblueJsonldPost = Static<typeof TransportSendinblueJsonldPostSchema>

export const TransportSendinblueJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    sendinblueApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sendinblue service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sendinblueSenderPhone: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender phone number for the Sendinblue service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSendinblue.jsonld-put',
    description:
      'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
    deprecated: false,
  },
)

export type TransportSendinblueJsonldPut = Static<typeof TransportSendinblueJsonldPutSchema>

export const TransportSimpleTextinGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    simpleTextinApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    simpleTextinFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The from value for the SimpleTextin service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSimpleTextin-get',
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export type TransportSimpleTextinGet = Static<typeof TransportSimpleTextinGetSchema>

export const TransportSimpleTextinPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    simpleTextinApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    simpleTextinFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The from value for the SimpleTextin service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSimpleTextin-post',
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export type TransportSimpleTextinPost = Static<typeof TransportSimpleTextinPostSchema>

export const TransportSimpleTextinPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    simpleTextinApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    simpleTextinFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The from value for the SimpleTextin service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSimpleTextin-put',
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export type TransportSimpleTextinPut = Static<typeof TransportSimpleTextinPutSchema>

export const TransportSimpleTextinJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    simpleTextinApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    simpleTextinFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The from value for the SimpleTextin service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSimpleTextin.jsonld-get',
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export type TransportSimpleTextinJsonldGet = Static<typeof TransportSimpleTextinJsonldGetSchema>

export const TransportSimpleTextinJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    simpleTextinApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    simpleTextinFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The from value for the SimpleTextin service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSimpleTextin.jsonld-post',
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export type TransportSimpleTextinJsonldPost = Static<typeof TransportSimpleTextinJsonldPostSchema>

export const TransportSimpleTextinJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    simpleTextinApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SimpleTextin service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    simpleTextinFrom: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'The from value for the SimpleTextin service.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSimpleTextin.jsonld-put',
    description:
      'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
    deprecated: false,
  },
)

export type TransportSimpleTextinJsonldPut = Static<typeof TransportSimpleTextinJsonldPutSchema>

export const TransportSinchGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    sinchAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sinchFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      Type.Null(),
    ]),
    sinchServicePlanId: Type.Union([
      Type.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSinch-get',
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export type TransportSinchGet = Static<typeof TransportSinchGetSchema>

export const TransportSinchPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sinchAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sinchFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      Type.Null(),
    ]),
    sinchServicePlanId: Type.Union([
      Type.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSinch-post',
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export type TransportSinchPost = Static<typeof TransportSinchPostSchema>

export const TransportSinchPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    sinchAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sinchFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      Type.Null(),
    ]),
    sinchServicePlanId: Type.Union([
      Type.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSinch-put',
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export type TransportSinchPut = Static<typeof TransportSinchPutSchema>

export const TransportSinchJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    sinchAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sinchFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      Type.Null(),
    ]),
    sinchServicePlanId: Type.Union([
      Type.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSinch.jsonld-get',
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export type TransportSinchJsonldGet = Static<typeof TransportSinchJsonldGetSchema>

export const TransportSinchJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sinchAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sinchFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      Type.Null(),
    ]),
    sinchServicePlanId: Type.Union([
      Type.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSinch.jsonld-post',
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export type TransportSinchJsonldPost = Static<typeof TransportSinchJsonldPostSchema>

export const TransportSinchJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    sinchAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the Sinch service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sinchFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Sinch service.' }),
      Type.Null(),
    ]),
    sinchServicePlanId: Type.Union([
      Type.String({ maxLength: 255, description: 'The service plan ID for the Sinch service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSinch.jsonld-put',
    description:
      'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
    deprecated: false,
  },
)

export type TransportSinchJsonldPut = Static<typeof TransportSinchJsonldPutSchema>

export const TransportSlackGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    slackChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      Type.Null(),
    ]),
    slackToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSlack-get',
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export type TransportSlackGet = Static<typeof TransportSlackGetSchema>

export const TransportSlackPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    slackChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      Type.Null(),
    ]),
    slackToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSlack-post',
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export type TransportSlackPost = Static<typeof TransportSlackPostSchema>

export const TransportSlackPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    slackChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      Type.Null(),
    ]),
    slackToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSlack-put',
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export type TransportSlackPut = Static<typeof TransportSlackPutSchema>

export const TransportSlackJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    slackChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      Type.Null(),
    ]),
    slackToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSlack.jsonld-get',
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export type TransportSlackJsonldGet = Static<typeof TransportSlackJsonldGetSchema>

export const TransportSlackJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    slackChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      Type.Null(),
    ]),
    slackToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSlack.jsonld-post',
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export type TransportSlackJsonldPost = Static<typeof TransportSlackJsonldPostSchema>

export const TransportSlackJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    slackChannel: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The channel (channel, private group, or IM channel to send message to, it can be an encoded ID, or a name) for the Slack service.',
      }),
      Type.Null(),
    ]),
    slackToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Slack service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSlack.jsonld-put',
    description:
      'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
    deprecated: false,
  },
)

export type TransportSlackJsonldPut = Static<typeof TransportSlackJsonldPutSchema>

export const TransportSms77GetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    sms77ApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sms77From: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSms77-get',
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export type TransportSms77Get = Static<typeof TransportSms77GetSchema>

export const TransportSms77PostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sms77ApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sms77From: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSms77-post',
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export type TransportSms77Post = Static<typeof TransportSms77PostSchema>

export const TransportSms77PutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    sms77ApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sms77From: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSms77-put',
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export type TransportSms77Put = Static<typeof TransportSms77PutSchema>

export const TransportSms77JsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    sms77ApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sms77From: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSms77.jsonld-get',
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export type TransportSms77JsonldGet = Static<typeof TransportSms77JsonldGetSchema>

export const TransportSms77JsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    sms77ApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sms77From: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSms77.jsonld-post',
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export type TransportSms77JsonldPost = Static<typeof TransportSms77JsonldPostSchema>

export const TransportSms77JsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    sms77ApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Sms77 service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    sms77From: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 255, description: 'The optional sender for the Sms77 service.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSms77.jsonld-put',
    description:
      'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
    deprecated: false,
  },
)

export type TransportSms77JsonldPut = Static<typeof TransportSms77JsonldPutSchema>

export const TransportSmsBiurasGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    smsBiurasApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsBiurasFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    smsBiurasUid: Type.Union([
      Type.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsBiuras-get',
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export type TransportSmsBiurasGet = Static<typeof TransportSmsBiurasGetSchema>

export const TransportSmsBiurasPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsBiurasApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsBiurasFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    smsBiurasUid: Type.Union([
      Type.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsBiuras-post',
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export type TransportSmsBiurasPost = Static<typeof TransportSmsBiurasPostSchema>

export const TransportSmsBiurasPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    smsBiurasApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsBiurasFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    smsBiurasUid: Type.Union([
      Type.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsBiuras-put',
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export type TransportSmsBiurasPut = Static<typeof TransportSmsBiurasPutSchema>

export const TransportSmsBiurasJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    smsBiurasApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsBiurasFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    smsBiurasUid: Type.Union([
      Type.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsBiuras.jsonld-get',
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export type TransportSmsBiurasJsonldGet = Static<typeof TransportSmsBiurasJsonldGetSchema>

export const TransportSmsBiurasJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsBiurasApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsBiurasFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    smsBiurasUid: Type.Union([
      Type.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsBiuras.jsonld-post',
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export type TransportSmsBiurasJsonldPost = Static<typeof TransportSmsBiurasJsonldPostSchema>

export const TransportSmsBiurasJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    smsBiurasApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the SMSBIURAS service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsBiurasFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    smsBiurasUid: Type.Union([
      Type.String({ maxLength: 255, description: 'The client code for the SMSBIURAS service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsBiuras.jsonld-put',
    description:
      'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
    deprecated: false,
  },
)

export type TransportSmsBiurasJsonldPut = Static<typeof TransportSmsBiurasJsonldPutSchema>

export const TransportSmsFactorGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    smsFactorPushType: Type.Union([
      Type.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorSender: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsFactor-get',
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export type TransportSmsFactorGet = Static<typeof TransportSmsFactorGetSchema>

export const TransportSmsFactorPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsFactorPushType: Type.Union([
      Type.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorSender: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsFactor-post',
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export type TransportSmsFactorPost = Static<typeof TransportSmsFactorPostSchema>

export const TransportSmsFactorPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    smsFactorPushType: Type.Union([
      Type.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorSender: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsFactor-put',
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export type TransportSmsFactorPut = Static<typeof TransportSmsFactorPutSchema>

export const TransportSmsFactorJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    smsFactorPushType: Type.Union([
      Type.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorSender: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsFactor.jsonld-get',
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export type TransportSmsFactorJsonldGet = Static<typeof TransportSmsFactorJsonldGetSchema>

export const TransportSmsFactorJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsFactorPushType: Type.Union([
      Type.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorSender: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsFactor.jsonld-post',
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export type TransportSmsFactorJsonldPost = Static<typeof TransportSmsFactorJsonldPostSchema>

export const TransportSmsFactorJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    smsFactorPushType: Type.Union([
      Type.String({ maxLength: 255, description: 'The push type for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorSender: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the SMSFactor service.' }),
      Type.Null(),
    ]),
    smsFactorToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the SMSFactor service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsFactor.jsonld-put',
    description:
      'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
    deprecated: false,
  },
)

export type TransportSmsFactorJsonldPut = Static<typeof TransportSmsFactorJsonldPutSchema>

export const TransportSmsapiGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    smsapiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      Type.Null(),
    ]),
    smsapiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsapi-get',
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export type TransportSmsapiGet = Static<typeof TransportSmsapiGetSchema>

export const TransportSmsapiPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsapiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      Type.Null(),
    ]),
    smsapiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsapi-post',
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export type TransportSmsapiPost = Static<typeof TransportSmsapiPostSchema>

export const TransportSmsapiPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    smsapiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      Type.Null(),
    ]),
    smsapiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsapi-put',
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export type TransportSmsapiPut = Static<typeof TransportSmsapiPutSchema>

export const TransportSmsapiJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    smsapiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      Type.Null(),
    ]),
    smsapiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsapi.jsonld-get',
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export type TransportSmsapiJsonldGet = Static<typeof TransportSmsapiJsonldGetSchema>

export const TransportSmsapiJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsapiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      Type.Null(),
    ]),
    smsapiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsapi.jsonld-post',
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export type TransportSmsapiJsonldPost = Static<typeof TransportSmsapiJsonldPostSchema>

export const TransportSmsapiJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    smsapiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender name for the SMS API service.' }),
      Type.Null(),
    ]),
    smsapiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the SMS API service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsapi.jsonld-put',
    description:
      'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
    deprecated: false,
  },
)

export type TransportSmsapiJsonldPut = Static<typeof TransportSmsapiJsonldPutSchema>

export const TransportSmscGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    smscFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      Type.Null(),
    ]),
    smscLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      Type.Null(),
    ]),
    smscPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsc-get',
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export type TransportSmscGet = Static<typeof TransportSmscGetSchema>

export const TransportSmscPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smscFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      Type.Null(),
    ]),
    smscLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      Type.Null(),
    ]),
    smscPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsc-post',
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export type TransportSmscPost = Static<typeof TransportSmscPostSchema>

export const TransportSmscPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    smscFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      Type.Null(),
    ]),
    smscLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      Type.Null(),
    ]),
    smscPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsc-put',
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export type TransportSmscPut = Static<typeof TransportSmscPutSchema>

export const TransportSmscJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    smscFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      Type.Null(),
    ]),
    smscLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      Type.Null(),
    ]),
    smscPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsc.jsonld-get',
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export type TransportSmscJsonldGet = Static<typeof TransportSmscJsonldGetSchema>

export const TransportSmscJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smscFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      Type.Null(),
    ]),
    smscLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      Type.Null(),
    ]),
    smscPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsc.jsonld-post',
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export type TransportSmscJsonldPost = Static<typeof TransportSmscJsonldPostSchema>

export const TransportSmscJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    smscFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The sender (NB: text identity, not a phone number) for the Smsc service.',
      }),
      Type.Null(),
    ]),
    smscLogin: Type.Union([
      Type.String({ maxLength: 255, description: 'The login for the Smsc service.' }),
      Type.Null(),
    ]),
    smscPassword: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API password for the Smsc service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsc.jsonld-put',
    description:
      'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
    deprecated: false,
  },
)

export type TransportSmscJsonldPut = Static<typeof TransportSmscJsonldPutSchema>

export const TransportSmsmodeGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    smsmodeApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsmodeFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsmode-get',
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export type TransportSmsmodeGet = Static<typeof TransportSmsmodeGetSchema>

export const TransportSmsmodePostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsmodeApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsmodeFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsmode-post',
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export type TransportSmsmodePost = Static<typeof TransportSmsmodePostSchema>

export const TransportSmsmodePutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    smsmodeApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsmodeFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsmode-put',
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export type TransportSmsmodePut = Static<typeof TransportSmsmodePutSchema>

export const TransportSmsmodeJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    smsmodeApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsmodeFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsmode.jsonld-get',
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export type TransportSmsmodeJsonldGet = Static<typeof TransportSmsmodeJsonldGetSchema>

export const TransportSmsmodeJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    smsmodeApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsmodeFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsmode.jsonld-post',
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export type TransportSmsmodeJsonldPost = Static<typeof TransportSmsmodeJsonldPostSchema>

export const TransportSmsmodeJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    smsmodeApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Smsmode service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    smsmodeFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Smsmode service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSmsmode.jsonld-put',
    description:
      'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
    deprecated: false,
  },
)

export type TransportSmsmodeJsonldPut = Static<typeof TransportSmsmodeJsonldPutSchema>

export const TransportSpotHitGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    spotHitFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      Type.Null(),
    ]),
    spotHitToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSpotHit-get',
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export type TransportSpotHitGet = Static<typeof TransportSpotHitGetSchema>

export const TransportSpotHitPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    spotHitFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      Type.Null(),
    ]),
    spotHitToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSpotHit-post',
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export type TransportSpotHitPost = Static<typeof TransportSpotHitPostSchema>

export const TransportSpotHitPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    spotHitFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      Type.Null(),
    ]),
    spotHitToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSpotHit-put',
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export type TransportSpotHitPut = Static<typeof TransportSpotHitPutSchema>

export const TransportSpotHitJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    spotHitFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      Type.Null(),
    ]),
    spotHitToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSpotHit.jsonld-get',
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export type TransportSpotHitJsonldGet = Static<typeof TransportSpotHitJsonldGetSchema>

export const TransportSpotHitJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    spotHitFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      Type.Null(),
    ]),
    spotHitToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSpotHit.jsonld-post',
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export type TransportSpotHitJsonldPost = Static<typeof TransportSpotHitJsonldPostSchema>

export const TransportSpotHitJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    spotHitFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender (3-11 letters, default is a 5 digits phone number) for the Spot-Hit service.',
      }),
      Type.Null(),
    ]),
    spotHitToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Spot-Hit service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportSpotHit.jsonld-put',
    description:
      'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
    deprecated: false,
  },
)

export type TransportSpotHitJsonldPut = Static<typeof TransportSpotHitJsonldPutSchema>

export const TransportTelegramGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    telegramChatId: Type.Union([
      Type.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      Type.Null(),
    ]),
    telegramToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelegram-get',
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export type TransportTelegramGet = Static<typeof TransportTelegramGetSchema>

export const TransportTelegramPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    telegramChatId: Type.Union([
      Type.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      Type.Null(),
    ]),
    telegramToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelegram-post',
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export type TransportTelegramPost = Static<typeof TransportTelegramPostSchema>

export const TransportTelegramPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    telegramChatId: Type.Union([
      Type.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      Type.Null(),
    ]),
    telegramToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelegram-put',
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export type TransportTelegramPut = Static<typeof TransportTelegramPutSchema>

export const TransportTelegramJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    telegramChatId: Type.Union([
      Type.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      Type.Null(),
    ]),
    telegramToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelegram.jsonld-get',
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export type TransportTelegramJsonldGet = Static<typeof TransportTelegramJsonldGetSchema>

export const TransportTelegramJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    telegramChatId: Type.Union([
      Type.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      Type.Null(),
    ]),
    telegramToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelegram.jsonld-post',
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export type TransportTelegramJsonldPost = Static<typeof TransportTelegramJsonldPostSchema>

export const TransportTelegramJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    telegramChatId: Type.Union([
      Type.String({ maxLength: 255, description: 'The chat ID for the Telegram service.' }),
      Type.Null(),
    ]),
    telegramToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Telegram service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelegram.jsonld-put',
    description:
      'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
    deprecated: false,
  },
)

export type TransportTelegramJsonldPut = Static<typeof TransportTelegramJsonldPutSchema>

export const TransportTelnyxGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    telnyxApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    telnyxFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      Type.Null(),
    ]),
    telnyxMessagingProfileId: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelnyx-get',
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export type TransportTelnyxGet = Static<typeof TransportTelnyxGetSchema>

export const TransportTelnyxPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    telnyxApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    telnyxFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      Type.Null(),
    ]),
    telnyxMessagingProfileId: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelnyx-post',
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export type TransportTelnyxPost = Static<typeof TransportTelnyxPostSchema>

export const TransportTelnyxPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    telnyxApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    telnyxFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      Type.Null(),
    ]),
    telnyxMessagingProfileId: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelnyx-put',
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export type TransportTelnyxPut = Static<typeof TransportTelnyxPutSchema>

export const TransportTelnyxJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    telnyxApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    telnyxFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      Type.Null(),
    ]),
    telnyxMessagingProfileId: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelnyx.jsonld-get',
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export type TransportTelnyxJsonldGet = Static<typeof TransportTelnyxJsonldGetSchema>

export const TransportTelnyxJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    telnyxApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    telnyxFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      Type.Null(),
    ]),
    telnyxMessagingProfileId: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelnyx.jsonld-post',
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export type TransportTelnyxJsonldPost = Static<typeof TransportTelnyxJsonldPostSchema>

export const TransportTelnyxJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    telnyxApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Telnyx service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    telnyxFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The from value for the Telnyx service.' }),
      Type.Null(),
    ]),
    telnyxMessagingProfileId: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The messaging profile ID (You need this in order to show a name to the recipient instead of just the phone number) for the Telnyx service.',
      }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTelnyx.jsonld-put',
    description:
      'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
    deprecated: false,
  },
)

export type TransportTelnyxJsonldPut = Static<typeof TransportTelnyxJsonldPutSchema>

export const TransportTermiiGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    termiiApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    termiiChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      Type.Null(),
    ]),
    termiiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTermii-get',
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export type TransportTermiiGet = Static<typeof TransportTermiiGetSchema>

export const TransportTermiiPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    termiiApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    termiiChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      Type.Null(),
    ]),
    termiiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTermii-post',
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export type TransportTermiiPost = Static<typeof TransportTermiiPostSchema>

export const TransportTermiiPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    termiiApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    termiiChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      Type.Null(),
    ]),
    termiiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTermii-put',
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export type TransportTermiiPut = Static<typeof TransportTermiiPutSchema>

export const TransportTermiiJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    termiiApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    termiiChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      Type.Null(),
    ]),
    termiiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTermii.jsonld-get',
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export type TransportTermiiJsonldGet = Static<typeof TransportTermiiJsonldGetSchema>

export const TransportTermiiJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    termiiApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    termiiChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      Type.Null(),
    ]),
    termiiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTermii.jsonld-post',
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export type TransportTermiiJsonldPost = Static<typeof TransportTermiiJsonldPostSchema>

export const TransportTermiiJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    termiiApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Termii service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    termiiChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Termii service.' }),
      Type.Null(),
    ]),
    termiiFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender value for the Termii service.' }),
      Type.Null(),
    ]),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTermii.jsonld-put',
    description:
      'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
    deprecated: false,
  },
)

export type TransportTermiiJsonldPut = Static<typeof TransportTermiiJsonldPutSchema>

export const TransportTrelloGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    trelloApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      Type.Null(),
    ]),
    trelloApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    trelloListId: Type.Union([
      Type.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTrello-get',
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export type TransportTrelloGet = Static<typeof TransportTrelloGetSchema>

export const TransportTrelloPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    trelloApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      Type.Null(),
    ]),
    trelloApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    trelloListId: Type.Union([
      Type.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTrello-post',
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export type TransportTrelloPost = Static<typeof TransportTrelloPostSchema>

export const TransportTrelloPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    trelloApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      Type.Null(),
    ]),
    trelloApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    trelloListId: Type.Union([
      Type.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTrello-put',
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export type TransportTrelloPut = Static<typeof TransportTrelloPutSchema>

export const TransportTrelloJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    trelloApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      Type.Null(),
    ]),
    trelloApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    trelloListId: Type.Union([
      Type.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTrello.jsonld-get',
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export type TransportTrelloJsonldGet = Static<typeof TransportTrelloJsonldGetSchema>

export const TransportTrelloJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    trelloApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      Type.Null(),
    ]),
    trelloApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    trelloListId: Type.Union([
      Type.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTrello.jsonld-post',
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export type TransportTrelloJsonldPost = Static<typeof TransportTrelloJsonldPostSchema>

export const TransportTrelloJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    trelloApiKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The API key for the Trello service.' }),
      Type.Null(),
    ]),
    trelloApiToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API token for the Trello service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    trelloListId: Type.Union([
      Type.String({ maxLength: 255, description: 'The list ID for the Trello service.' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTrello.jsonld-put',
    description:
      'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
    deprecated: false,
  },
)

export type TransportTrelloJsonldPut = Static<typeof TransportTrelloJsonldPutSchema>

export const TransportTurboSmsGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    turboSmsAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    turboSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTurboSms-get',
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export type TransportTurboSmsGet = Static<typeof TransportTurboSmsGetSchema>

export const TransportTurboSmsPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    turboSmsAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    turboSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTurboSms-post',
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export type TransportTurboSmsPost = Static<typeof TransportTurboSmsPostSchema>

export const TransportTurboSmsPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    turboSmsAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    turboSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTurboSms-put',
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export type TransportTurboSmsPut = Static<typeof TransportTurboSmsPutSchema>

export const TransportTurboSmsJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    turboSmsAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    turboSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTurboSms.jsonld-get',
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export type TransportTurboSmsJsonldGet = Static<typeof TransportTurboSmsJsonldGetSchema>

export const TransportTurboSmsJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    turboSmsAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    turboSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTurboSms.jsonld-post',
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export type TransportTurboSmsJsonldPost = Static<typeof TransportTurboSmsJsonldPostSchema>

export const TransportTurboSmsJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    turboSmsAuthToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The auth token for the TurboSms service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
    turboSmsFrom: Type.Union([
      Type.String({
        maxLength: 255,
        description:
          'The sender name (should be alphanumeric, max 20 characters and activated in your TurboSms account) for the TurboSms service.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTurboSms.jsonld-put',
    description:
      'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
    deprecated: false,
  },
)

export type TransportTurboSmsJsonldPut = Static<typeof TransportTurboSmsJsonldPutSchema>

export const TransportTwilioGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twilioFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioSid: Type.Union([
      Type.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwilio-get',
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export type TransportTwilioGet = Static<typeof TransportTwilioGetSchema>

export const TransportTwilioPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twilioFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioSid: Type.Union([
      Type.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwilio-post',
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export type TransportTwilioPost = Static<typeof TransportTwilioPostSchema>

export const TransportTwilioPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twilioFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioSid: Type.Union([
      Type.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwilio-put',
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export type TransportTwilioPut = Static<typeof TransportTwilioPutSchema>

export const TransportTwilioJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twilioFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioSid: Type.Union([
      Type.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwilio.jsonld-get',
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export type TransportTwilioJsonldGet = Static<typeof TransportTwilioJsonldGetSchema>

export const TransportTwilioJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twilioFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioSid: Type.Union([
      Type.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwilio.jsonld-post',
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export type TransportTwilioJsonldPost = Static<typeof TransportTwilioJsonldPostSchema>

export const TransportTwilioJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twilioFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioSid: Type.Union([
      Type.String({ maxLength: 255, description: 'The SID for the Twilio service.' }),
      Type.Null(),
    ]),
    twilioToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Twilio service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwilio.jsonld-put',
    description:
      'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
    deprecated: false,
  },
)

export type TransportTwilioJsonldPut = Static<typeof TransportTwilioJsonldPutSchema>

export const TransportTwitterGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twitterAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwitter-get',
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export type TransportTwitterGet = Static<typeof TransportTwitterGetSchema>

export const TransportTwitterPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twitterAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwitter-post',
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export type TransportTwitterPost = Static<typeof TransportTwitterPostSchema>

export const TransportTwitterPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twitterAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwitter-put',
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export type TransportTwitterPut = Static<typeof TransportTwitterPutSchema>

export const TransportTwitterJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twitterAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwitter.jsonld-get',
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export type TransportTwitterJsonldGet = Static<typeof TransportTwitterJsonldGetSchema>

export const TransportTwitterJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twitterAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwitter.jsonld-post',
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export type TransportTwitterJsonldPost = Static<typeof TransportTwitterJsonldPostSchema>

export const TransportTwitterJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    twitterAccessToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The access token for the Twitter service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportTwitter.jsonld-put',
    description:
      'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
    deprecated: false,
  },
)

export type TransportTwitterJsonldPut = Static<typeof TransportTwitterJsonldPutSchema>

export const TransportVonageGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    vonageFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportVonage-get',
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export type TransportVonageGet = Static<typeof TransportVonageGetSchema>

export const TransportVonagePostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    vonageFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportVonage-post',
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export type TransportVonagePost = Static<typeof TransportVonagePostSchema>

export const TransportVonagePutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    vonageFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportVonage-put',
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export type TransportVonagePut = Static<typeof TransportVonagePutSchema>

export const TransportVonageJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    vonageFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportVonage.jsonld-get',
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export type TransportVonageJsonldGet = Static<typeof TransportVonageJsonldGetSchema>

export const TransportVonageJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    vonageFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportVonage.jsonld-post',
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export type TransportVonageJsonldPost = Static<typeof TransportVonageJsonldPostSchema>

export const TransportVonageJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    vonageFrom: Type.Union([
      Type.String({ maxLength: 255, description: 'The sender for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageKey: Type.Union([
      Type.String({ maxLength: 255, description: 'The key for the Vonage service.' }),
      Type.Null(),
    ]),
    vonageSecret: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The secret for the Vonage service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportVonage.jsonld-put',
    description:
      'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
    deprecated: false,
  },
)

export type TransportVonageJsonldPut = Static<typeof TransportVonageJsonldPutSchema>

export const TransportWebhookGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    httpMethodCode: Type.String({ description: 'The HTTP request method that must be used.' }),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mustBeEncryptedValue: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    webhookHeaders: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        Type.Null(),
      ]),
    ),
    webhookUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1000,
        description: 'The URL for the Webhook service.',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportWebhook-get',
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export type TransportWebhookGet = Static<typeof TransportWebhookGetSchema>

export const TransportWebhookPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    httpMethodCode: Type.String({ description: 'The HTTP request method that must be used.' }),
    mustBeEncryptedValue: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    webhookHeaders: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        Type.Null(),
      ]),
    ),
    webhookUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1000,
        description: 'The URL for the Webhook service.',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportWebhook-post',
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export type TransportWebhookPost = Static<typeof TransportWebhookPostSchema>

export const TransportWebhookPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    httpMethodCode: Type.String({ description: 'The HTTP request method that must be used.' }),
    mustBeEncryptedValue: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    webhookHeaders: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        Type.Null(),
      ]),
    ),
    webhookUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1000,
        description: 'The URL for the Webhook service.',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportWebhook-put',
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export type TransportWebhookPut = Static<typeof TransportWebhookPutSchema>

export const TransportWebhookJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    httpMethodCode: Type.String({ description: 'The HTTP request method that must be used.' }),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    mustBeEncryptedValue: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    webhookHeaders: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        Type.Null(),
      ]),
    ),
    webhookUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1000,
        description: 'The URL for the Webhook service.',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportWebhook.jsonld-get',
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export type TransportWebhookJsonldGet = Static<typeof TransportWebhookJsonldGetSchema>

export const TransportWebhookJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    httpMethodCode: Type.String({ description: 'The HTTP request method that must be used.' }),
    mustBeEncryptedValue: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    webhookHeaders: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        Type.Null(),
      ]),
    ),
    webhookUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1000,
        description: 'The URL for the Webhook service.',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportWebhook.jsonld-post',
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export type TransportWebhookJsonldPost = Static<typeof TransportWebhookJsonldPostSchema>

export const TransportWebhookJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    httpMethodCode: Type.String({ description: 'The HTTP request method that must be used.' }),
    mustBeEncryptedValue: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 1000,
          description:
            'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    webhookHeaders: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'The HTTP request headers, if any, for the Webhook service. To use the encrypted value:  E.g., Authorization: Bearer ENCRYPTED_VALUE.',
        }),
        Type.Null(),
      ]),
    ),
    webhookUrl: Type.Union([
      Type.String({
        format: 'uri',
        maxLength: 1000,
        description: 'The URL for the Webhook service.',
        externalDocs: { url: 'https://schema.org/url' },
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportWebhook.jsonld-put',
    description:
      'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
    deprecated: false,
  },
)

export type TransportWebhookJsonldPut = Static<typeof TransportWebhookJsonldPutSchema>

export const TransportYunpianGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    yunpianApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportYunpian-get',
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export type TransportYunpianGet = Static<typeof TransportYunpianGetSchema>

export const TransportYunpianPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    yunpianApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportYunpian-post',
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export type TransportYunpianPost = Static<typeof TransportYunpianPostSchema>

export const TransportYunpianPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    yunpianApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportYunpian-put',
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export type TransportYunpianPut = Static<typeof TransportYunpianPutSchema>

export const TransportYunpianJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    yunpianApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportYunpian.jsonld-get',
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export type TransportYunpianJsonldGet = Static<typeof TransportYunpianJsonldGetSchema>

export const TransportYunpianJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    yunpianApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportYunpian.jsonld-post',
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export type TransportYunpianJsonldPost = Static<typeof TransportYunpianJsonldPostSchema>

export const TransportYunpianJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    yunpianApiKey: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The API key for the Yunpian service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportYunpian.jsonld-put',
    description:
      'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
    deprecated: false,
  },
)

export type TransportYunpianJsonldPut = Static<typeof TransportYunpianJsonldPutSchema>

export const TransportZendeskGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zendeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The login email address for the Zendesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    zendeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      Type.Null(),
    ]),
    zendeskToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZendesk-get',
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export type TransportZendeskGet = Static<typeof TransportZendeskGetSchema>

export const TransportZendeskPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zendeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The login email address for the Zendesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    zendeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      Type.Null(),
    ]),
    zendeskToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZendesk-post',
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export type TransportZendeskPost = Static<typeof TransportZendeskPostSchema>

export const TransportZendeskPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zendeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The login email address for the Zendesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    zendeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      Type.Null(),
    ]),
    zendeskToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZendesk-put',
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export type TransportZendeskPut = Static<typeof TransportZendeskPutSchema>

export const TransportZendeskJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zendeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The login email address for the Zendesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    zendeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      Type.Null(),
    ]),
    zendeskToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZendesk.jsonld-get',
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export type TransportZendeskJsonldGet = Static<typeof TransportZendeskJsonldGetSchema>

export const TransportZendeskJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zendeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The login email address for the Zendesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    zendeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      Type.Null(),
    ]),
    zendeskToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZendesk.jsonld-post',
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export type TransportZendeskJsonldPost = Static<typeof TransportZendeskJsonldPostSchema>

export const TransportZendeskJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zendeskEmail: Type.Union([
      Type.String({
        format: 'email',
        maxLength: 255,
        description: 'The login email address for the Zendesk service.',
        externalDocs: { url: 'https://schema.org/email' },
      }),
      Type.Null(),
    ]),
    zendeskHost: Type.Union([
      Type.String({
        maxLength: 255,
        description: 'The host name for the Zendesk service (domain.zendesk.com).',
      }),
      Type.Null(),
    ]),
    zendeskToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zendesk service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZendesk.jsonld-put',
    description:
      'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
    deprecated: false,
  },
)

export type TransportZendeskJsonldPut = Static<typeof TransportZendeskJsonldPutSchema>

export const TransportZulipGetSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zulipChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipEmail: Type.Union([
      Type.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZulip-get',
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export type TransportZulipGet = Static<typeof TransportZulipGetSchema>

export const TransportZulipPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zulipChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipEmail: Type.Union([
      Type.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZulip-post',
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export type TransportZulipPost = Static<typeof TransportZulipPostSchema>

export const TransportZulipPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zulipChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipEmail: Type.Union([
      Type.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZulip-put',
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export type TransportZulipPut = Static<typeof TransportZulipPutSchema>

export const TransportZulipJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the resource instance was created. This date-time is in the UTC timezone.',
      }),
    ),
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
          readOnly: true,
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    resourceOwner: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the person who owns this resource.' }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zulipChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipEmail: Type.Union([
      Type.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZulip.jsonld-get',
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export type TransportZulipJsonldGet = Static<typeof TransportZulipJsonldGetSchema>

export const TransportZulipJsonldPostSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    partition: Type.String({
      description:
        'The partition that contains this resource instance. The resource cannot be moved to another partition.',
    }),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zulipChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipEmail: Type.Union([
      Type.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZulip.jsonld-post',
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export type TransportZulipJsonldPost = Static<typeof TransportZulipJsonldPostSchema>

export const TransportZulipJsonldPutSchema = Type.Object(
  {
    dataSegmentCode: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 50,
          description:
            'User-provided string on which to segment and filter data. Max 50 characters.',
        }),
        Type.Null(),
      ]),
    ),
    transportName: Type.Union([
      Type.String({ maxLength: 255, description: 'The name of the transport.' }),
      Type.Null(),
    ]),
    zulipChannel: Type.Union([
      Type.String({ maxLength: 255, description: 'The channel for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipEmail: Type.Union([
      Type.String({ maxLength: 255, description: 'The email for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipHost: Type.Union([
      Type.String({ maxLength: 255, description: 'The host for the Zulip service.' }),
      Type.Null(),
    ]),
    zulipToken: Type.Union([
      Type.String({
        maxLength: 1000,
        description: 'The token for the Zulip service. Stored in encrypted format.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TransportZulip.jsonld-put',
    description:
      'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
    deprecated: false,
  },
)

export type TransportZulipJsonldPut = Static<typeof TransportZulipJsonldPutSchema>

export const UserAccountGetSchema = Type.Object(
  {
    accountLevelCode: Type.Optional(Type.String({ description: 'The account level of the user.' })),
    creditsOveragePercentTripSwitch: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([Type.String({ description: 'The email address of the user.' }), Type.Null()]),
    ),
    firstName: Type.Optional(Type.String({ description: 'The first name of the user.' })),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
        }),
        Type.Null(),
      ]),
    ),
    isDelinquent: Type.Optional(
      Type.Boolean({ description: 'Whether the user account has overdue payments.' }),
    ),
    lastName: Type.Optional(
      Type.Union([Type.String({ description: 'The last name of the user.' }), Type.Null()]),
    ),
    timezoneCode: Type.Optional(Type.String({ description: 'The timezone of the user.' })),
  },
  {
    ref: 'UserAccount-get',
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  },
)

export type UserAccountGet = Static<typeof UserAccountGetSchema>

export const UserAccountPutSchema = Type.Object(
  {
    creditsOveragePercentTripSwitch: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UserAccount-put',
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  },
)

export type UserAccountPut = Static<typeof UserAccountPutSchema>

export const UserAccountJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    accountLevelCode: Type.Optional(Type.String({ description: 'The account level of the user.' })),
    creditsOveragePercentTripSwitch: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([Type.String({ description: 'The email address of the user.' }), Type.Null()]),
    ),
    firstName: Type.Optional(Type.String({ description: 'The first name of the user.' })),
    id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The unique identifier of the resource instance.',
        }),
        Type.Null(),
      ]),
    ),
    isDelinquent: Type.Optional(
      Type.Boolean({ description: 'Whether the user account has overdue payments.' }),
    ),
    lastName: Type.Optional(
      Type.Union([Type.String({ description: 'The last name of the user.' }), Type.Null()]),
    ),
    timezoneCode: Type.Optional(Type.String({ description: 'The timezone of the user.' })),
  },
  {
    ref: 'UserAccount.jsonld-get',
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  },
)

export type UserAccountJsonldGet = Static<typeof UserAccountJsonldGetSchema>

export const UserAccountJsonldPutSchema = Type.Object(
  {
    creditsOveragePercentTripSwitch: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description:
            "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UserAccount.jsonld-put',
    description:
      'The UserAccount resource contains basic information regarding the authenticated user account.',
    deprecated: false,
  },
)

export type UserAccountJsonldPut = Static<typeof UserAccountJsonldPutSchema>

export const UserAccountLevelCodeGetSchema = Type.Object(
  {
    codeName: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'UserAccountLevelCode-get',
    description:
      'The UserAccountLevelCode resource is a set of codes that describes the different levels that can be assigned to user accounts.',
    deprecated: false,
  },
)

export type UserAccountLevelCodeGet = Static<typeof UserAccountLevelCodeGetSchema>

export const UserAccountLevelCodeJsonldGetSchema = Type.Object(
  {
    '@context': Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Object({
            '@vocab': Type.String(),
            hydra: Type.Literal('http://www.w3.org/ns/hydra/core#'),
          }),
        ],
        { readOnly: true },
      ),
    ),
    '@id': Type.Optional(Type.String({ readOnly: true })),
    '@type': Type.Optional(Type.String({ readOnly: true })),
    codeName: Type.Optional(Type.String({ readOnly: true })),
    id: Type.Optional(Type.String({ readOnly: true })),
  },
  {
    ref: 'UserAccountLevelCode.jsonld-get',
    description:
      'The UserAccountLevelCode resource is a set of codes that describes the different levels that can be assigned to user accounts.',
    deprecated: false,
  },
)

export type UserAccountLevelCodeJsonldGet = Static<typeof UserAccountLevelCodeJsonldGetSchema>

export const OauthSecurityScheme = {
  description: 'OAuth 2.0 client credentials Grant',
  flows: {
    clientCredentials: {
      scopes: { full: 'Full access', read: 'Read-only access' },
      tokenUrl: '/oauth/v2/access-token/',
    },
  },
  type: 'oauth2',
}
