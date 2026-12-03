import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AlertLogGetSchema = type({
  'alertLogErrorMessage?': type('string | null').describe(
    'The reason why the dispatch of the alert failed.',
  ),
  'alertLogMessageId?': type('string | null').describe(
    'The id of the successfully dispatched message as received from the transport that was used.',
  ),
  'alertLogStatusCode?': type('string').describe('The status of the alert log.'),
  'alertService?': type('string').describe('The alert service that is related to this resource.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type('string | null').describe(
    'User-provided string on which to segment and filter data. Max 50 characters.',
  ),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'monitor?': type('string').describe('The monitor that is related to this resource instance.'),
  'partition?': type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'ping?': type('string | null').describe('The ping that triggered this resource instance.'),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  'webhookResponseBody?': type('string | null').describe(
    'The response body returned by a successful request to a webhook URL. Length limited to 1,000 characters.',
  ),
  'webhookResponseHeaders?': type('string[] | null').describe(
    'The response headers returned by a successful request to a webhook URL.',
  ),
})
  .describe(
    'The AlertLog resource is a chronological record of all the alerts that have been triggered, including the status of each alert.',
  )
  .configure({ ref: 'AlertLog-get' })

export type AlertLogGet = typeof AlertLogGetSchema.infer

export const AlertLogJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'alertLogErrorMessage?': type('string | null').describe(
    'The reason why the dispatch of the alert failed.',
  ),
  'alertLogMessageId?': type('string | null').describe(
    'The id of the successfully dispatched message as received from the transport that was used.',
  ),
  'alertLogStatusCode?': type('string').describe('The status of the alert log.'),
  'alertService?': type('string').describe('The alert service that is related to this resource.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type('string | null').describe(
    'User-provided string on which to segment and filter data. Max 50 characters.',
  ),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'monitor?': type('string').describe('The monitor that is related to this resource instance.'),
  'partition?': type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'ping?': type('string | null').describe('The ping that triggered this resource instance.'),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  'webhookResponseBody?': type('string | null').describe(
    'The response body returned by a successful request to a webhook URL. Length limited to 1,000 characters.',
  ),
  'webhookResponseHeaders?': type('string[] | null').describe(
    'The response headers returned by a successful request to a webhook URL.',
  ),
})
  .describe(
    'The AlertLog resource is a chronological record of all the alerts that have been triggered, including the status of each alert.',
  )
  .configure({ ref: 'AlertLog.jsonld-get' })

export type AlertLogJsonldGet = typeof AlertLogJsonldGetSchema.infer

export const AlertLogStatusCodeGetSchema = type({ 'id?': 'string' })
  .describe(
    'The AlertLogStatusCode resource is a set of codes that describes the outcomes of the dispatching of an alert.',
  )
  .configure({ ref: 'AlertLogStatusCode-get' })

export type AlertLogStatusCodeGet = typeof AlertLogStatusCodeGetSchema.infer

export const AlertLogStatusCodeJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'id?': 'string',
})
  .describe(
    'The AlertLogStatusCode resource is a set of codes that describes the outcomes of the dispatching of an alert.',
  )
  .configure({ ref: 'AlertLogStatusCode.jsonld-get' })

export type AlertLogStatusCodeJsonldGet = typeof AlertLogStatusCodeJsonldGetSchema.infer

export const AlertServiceGetSchema = type({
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
  alertServiceTransportCode: type('string | null').describe('The transport of the alert service.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'creditsPerTransportAlert?': type('number.integer').describe(
    'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
  ),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'mediaObjects?': type('string[]').describe(
    'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
  ),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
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
})
  .describe(
    'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
  )
  .configure({ ref: 'AlertService-get' })

export type AlertServiceGet = typeof AlertServiceGetSchema.infer

export const AlertServicePostSchema = type({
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
  alertServiceTransportCode: type('string | null').describe('The transport of the alert service.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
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
})
  .describe(
    'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
  )
  .configure({ ref: 'AlertService-post' })

export type AlertServicePost = typeof AlertServicePostSchema.infer

export const AlertServicePutSchema = type({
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
})
  .describe(
    'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
  )
  .configure({ ref: 'AlertService-put' })

export type AlertServicePut = typeof AlertServicePutSchema.infer

export const AlertServiceJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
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
  alertServiceTransportCode: type('string | null').describe('The transport of the alert service.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'creditsPerTransportAlert?': type('number.integer').describe(
    'The phone number where alerts will be sent. Ensure that the number format complies with the external transport service that will send the alert.',
  ),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'mediaObjects?': type('string[]').describe(
    'Media objects that must be sent with each alert. Only applicable when you use your own email alert services.',
  ),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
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
})
  .describe(
    'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
  )
  .configure({ ref: 'AlertService.jsonld-get' })

export type AlertServiceJsonldGet = typeof AlertServiceJsonldGetSchema.infer

export const AlertServiceJsonldPostSchema = type({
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
  alertServiceTransportCode: type('string | null').describe('The transport of the alert service.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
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
})
  .describe(
    'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
  )
  .configure({ ref: 'AlertService.jsonld-post' })

export type AlertServiceJsonldPost = typeof AlertServiceJsonldPostSchema.infer

export const AlertServiceJsonldPutSchema = type({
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
})
  .describe(
    'The AlertService resource is a collection of services that can be used to dispatch an alert. Each alert service uses a distinct message transport.',
  )
  .configure({ ref: 'AlertService.jsonld-put' })

export type AlertServiceJsonldPut = typeof AlertServiceJsonldPutSchema.infer

export const AlertServiceTransportCodeGetSchema = type({ 'codeName?': 'string', 'id?': 'string' })
  .describe(
    'The AlertServiceTransportCode resource is a set of codes that describes the type of transport that is used by an alert service.',
  )
  .configure({ ref: 'AlertServiceTransportCode-get' })

export type AlertServiceTransportCodeGet = typeof AlertServiceTransportCodeGetSchema.infer

export const AlertServiceTransportCodeJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'codeName?': 'string',
  'id?': 'string',
})
  .describe(
    'The AlertServiceTransportCode resource is a set of codes that describes the type of transport that is used by an alert service.',
  )
  .configure({ ref: 'AlertServiceTransportCode.jsonld-get' })

export type AlertServiceTransportCodeJsonldGet =
  typeof AlertServiceTransportCodeJsonldGetSchema.infer

export const CreditsConsumptionGetSchema = type({
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'creditsConsumptionEventCode?': type('string | null').describe(
    'The type of event that consumed the credits.',
  ),
  'creditsConsumptionNotes?': type('string | null').describe(
    'Notes that add additional information to the resource.',
  ),
  'creditsEventId?': type('string.uuid | null').describe(
    'The ID of the event (Ping resource or AlertLog resource) that consumed the credits.',
  ),
  'creditsEventIri?': type('string | null').describe(
    'The IRI of the event that is related to this resource.',
  ),
  'creditsUsed?': type('string | null').describe('The number of credits that were consumed.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
})
  .describe(
    'The CreditsConsumption resource is a chronological record of all the credits that have been consumed, including the reason for the consumption.',
  )
  .configure({ ref: 'CreditsConsumption-get' })

export type CreditsConsumptionGet = typeof CreditsConsumptionGetSchema.infer

export const CreditsConsumptionJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'creditsConsumptionEventCode?': type('string | null').describe(
    'The type of event that consumed the credits.',
  ),
  'creditsConsumptionNotes?': type('string | null').describe(
    'Notes that add additional information to the resource.',
  ),
  'creditsEventId?': type('string.uuid | null').describe(
    'The ID of the event (Ping resource or AlertLog resource) that consumed the credits.',
  ),
  'creditsEventIri?': type('string | null').describe(
    'The IRI of the event that is related to this resource.',
  ),
  'creditsUsed?': type('string | null').describe('The number of credits that were consumed.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
})
  .describe(
    'The CreditsConsumption resource is a chronological record of all the credits that have been consumed, including the reason for the consumption.',
  )
  .configure({ ref: 'CreditsConsumption.jsonld-get' })

export type CreditsConsumptionJsonldGet = typeof CreditsConsumptionJsonldGetSchema.infer

export const HttpMethodCodeGetSchema = type({
  'codeName?': type('string').describe('The name of the code.'),
  'id?': type('string | null').describe('The unique identifier of the resource instance.'),
})
  .describe(
    'The HttpMethodCode resource is a set of codes that describes the possible methods that can used used when making an HTTP request.',
  )
  .configure({ ref: 'HttpMethodCode-get' })

export type HttpMethodCodeGet = typeof HttpMethodCodeGetSchema.infer

export const HttpMethodCodeJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'codeName?': type('string').describe('The name of the code.'),
  'id?': type('string | null').describe('The unique identifier of the resource instance.'),
})
  .describe(
    'The HttpMethodCode resource is a set of codes that describes the possible methods that can used used when making an HTTP request.',
  )
  .configure({ ref: 'HttpMethodCode.jsonld-get' })

export type HttpMethodCodeJsonldGet = typeof HttpMethodCodeJsonldGetSchema.infer

export const MediaObjectGetSchema = type({
  'contentUrl?': type('string | null').describe('Where the media file can be accessed.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'fileSize?': type('number.integer | null').describe('The size of the media file.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'keywords?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'A string of keywords that can be used to search for a resource. Max 100 characters.',
    ),
  'mimeType?': type('string | null').describe('The mime type of the media file.'),
  'originalName?': type('string | null').describe('The original name of the media file.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
})
  .describe(
    'The MediaObject resource is a collection of media objects that can be attached to alerts that are dispatched via an email transport.',
  )
  .configure({ ref: 'MediaObject-get' })

export type MediaObjectGet = typeof MediaObjectGetSchema.infer

export const MediaObjectJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'contentUrl?': type('string | null').describe('Where the media file can be accessed.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'fileSize?': type('number.integer | null').describe('The size of the media file.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'keywords?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'A string of keywords that can be used to search for a resource. Max 100 characters.',
    ),
  'mimeType?': type('string | null').describe('The mime type of the media file.'),
  'originalName?': type('string | null').describe('The original name of the media file.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
})
  .describe(
    'The MediaObject resource is a collection of media objects that can be attached to alerts that are dispatched via an email transport.',
  )
  .configure({ ref: 'MediaObject.jsonld-get' })

export type MediaObjectJsonldGet = typeof MediaObjectJsonldGetSchema.infer

export const MonitorGetSchema = type({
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'humanizedInterval?': type('string | null').describe(
    'The expected ping / run interval of this monitor in human readable form.',
  ),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'internalMonitorName?': type('string').describe(
    'The internal name of the monitor. This name is used in alerts when you use the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. The monitorName field is used when you use your own alert services.',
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
  'lastPingAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the last ping was received. This date-time is in the UTC timezone.'),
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
  'monitorStatusCode?': type('string').describe('The status of the monitor.'),
  monitorTypeCode: type('string | null').describe('The type of the monitor.'),
  'nextPingAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the next ping is expected. This date-time is in the UTC timezone.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'pingSecret?': type('string').describe(
    'A secret key that can be sent in the X_PING_SECRET HTTP request header of a ping for additional security. Sending the secret is recommended for unauthenticated ping requests. It is redundant for OAuth authenticated ping requests that have the "Authorization: Bearer" header.',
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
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
  'startMonitorAtUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The startMonitorAt date-time in the UTC timezone.'),
  'systemMessages?': type('string[]').describe('Service notes regarding the resource.'),
  timezoneCode: type('string').describe(
    'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
  ),
  'webResponseSecondsLimit?': type('number.integer >= 0 | null').describe(
    'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
  ),
  'webResponseUrl?': type('string.url | null').describe(
    'The URL that the Web Response monitor type must evaluate for the specified conditions.',
  ),
})
  .describe(
    'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
  )
  .configure({ ref: 'Monitor-get' })

export type MonitorGet = typeof MonitorGetSchema.infer

export const MonitorPostSchema = type({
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
  monitorTypeCode: type('string | null').describe('The type of the monitor.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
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
})
  .describe(
    'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
  )
  .configure({ ref: 'Monitor-post' })

export type MonitorPost = typeof MonitorPostSchema.infer

export const MonitorPutSchema = type({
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
})
  .describe(
    'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
  )
  .configure({ ref: 'Monitor-put' })

export type MonitorPut = typeof MonitorPutSchema.infer

export const MonitorJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'humanizedInterval?': type('string | null').describe(
    'The expected ping / run interval of this monitor in human readable form.',
  ),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'internalMonitorName?': type('string').describe(
    'The internal name of the monitor. This name is used in alerts when you use the built-in alert services. Sending user-supplied text via our own email server is too big a risk to our email reputation. The monitorName field is used when you use your own alert services.',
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
  'lastPingAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the last ping was received. This date-time is in the UTC timezone.'),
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
  'monitorStatusCode?': type('string').describe('The status of the monitor.'),
  monitorTypeCode: type('string | null').describe('The type of the monitor.'),
  'nextPingAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the next ping is expected. This date-time is in the UTC timezone.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'pingSecret?': type('string').describe(
    'A secret key that can be sent in the X_PING_SECRET HTTP request header of a ping for additional security. Sending the secret is recommended for unauthenticated ping requests. It is redundant for OAuth authenticated ping requests that have the "Authorization: Bearer" header.',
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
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
  'startMonitorAtUtc?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The startMonitorAt date-time in the UTC timezone.'),
  'systemMessages?': type('string[]').describe('Service notes regarding the resource.'),
  timezoneCode: type('string').describe(
    'The timezone of the monitor. Dates and times in alerts and reports will be in this time zone.',
  ),
  'webResponseSecondsLimit?': type('number.integer >= 0 | null').describe(
    'The time in seconds that the Web Response monitor type must allow for the web page to respond.',
  ),
  'webResponseUrl?': type('string.url | null').describe(
    'The URL that the Web Response monitor type must evaluate for the specified conditions.',
  ),
})
  .describe(
    'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
  )
  .configure({ ref: 'Monitor.jsonld-get' })

export type MonitorJsonldGet = typeof MonitorJsonldGetSchema.infer

export const MonitorJsonldPostSchema = type({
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
  monitorTypeCode: type('string | null').describe('The type of the monitor.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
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
})
  .describe(
    'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
  )
  .configure({ ref: 'Monitor.jsonld-post' })

export type MonitorJsonldPost = typeof MonitorJsonldPostSchema.infer

export const MonitorJsonldPutSchema = type({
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
})
  .describe(
    'The Monitor resource is a collection of services that monitor the presence and/or absence of pings, and follow sets of rules to dispatch or not dispatch alerts.',
  )
  .configure({ ref: 'Monitor.jsonld-put' })

export type MonitorJsonldPut = typeof MonitorJsonldPutSchema.infer

export const MonitorStatusCodeGetSchema = type({ 'codeDescription?': 'string', 'id?': 'string' })
  .describe(
    'The MonitorStatusCode resource is a set of codes that describes the possible statuses of a monitor.',
  )
  .configure({ ref: 'MonitorStatusCode-get' })

export type MonitorStatusCodeGet = typeof MonitorStatusCodeGetSchema.infer

export const MonitorStatusCodeJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'codeDescription?': 'string',
  'id?': 'string',
})
  .describe(
    'The MonitorStatusCode resource is a set of codes that describes the possible statuses of a monitor.',
  )
  .configure({ ref: 'MonitorStatusCode.jsonld-get' })

export type MonitorStatusCodeJsonldGet = typeof MonitorStatusCodeJsonldGetSchema.infer

export const MonitorStatusLogGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type('string | null').describe(
    'User-provided string on which to segment and filter data. Max 50 characters.',
  ),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'monitor?': type('string').describe('The monitor that is related to this resource instance.'),
  'monitorStatusCode?': type('string').describe('The status of the monitor.'),
  'partition?': type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'ping?': type('string | null').describe('The ping that triggered this resource instance.'),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
})
  .describe(
    'The MonitorStatusLog resource is a chronological record of all the changes in status that monitors have undergone.',
  )
  .configure({ ref: 'MonitorStatusLog-get' })

export type MonitorStatusLogGet = typeof MonitorStatusLogGetSchema.infer

export const MonitorStatusLogJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type('string | null').describe(
    'User-provided string on which to segment and filter data. Max 50 characters.',
  ),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'monitor?': type('string').describe('The monitor that is related to this resource instance.'),
  'monitorStatusCode?': type('string').describe('The status of the monitor.'),
  'partition?': type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'ping?': type('string | null').describe('The ping that triggered this resource instance.'),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
})
  .describe(
    'The MonitorStatusLog resource is a chronological record of all the changes in status that monitors have undergone.',
  )
  .configure({ ref: 'MonitorStatusLog.jsonld-get' })

export type MonitorStatusLogJsonldGet = typeof MonitorStatusLogJsonldGetSchema.infer

export const MonitorTypeCodeGetSchema = type({
  'codeDescription?': 'string',
  'codeDescriptionExpanded?': 'string',
  'id?': 'string',
})
  .describe(
    'The MonitorTypeCode resource is a set of codes that describes the different types of monitors that are available.',
  )
  .configure({ ref: 'MonitorTypeCode-get' })

export type MonitorTypeCodeGet = typeof MonitorTypeCodeGetSchema.infer

export const MonitorTypeCodeJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'codeDescription?': 'string',
  'codeDescriptionExpanded?': 'string',
  'id?': 'string',
})
  .describe(
    'The MonitorTypeCode resource is a set of codes that describes the different types of monitors that are available.',
  )
  .configure({ ref: 'MonitorTypeCode.jsonld-get' })

export type MonitorTypeCodeJsonldGet = typeof MonitorTypeCodeJsonldGetSchema.infer

export const PartitionGetSchema = type({
  'alertServices?': type('string[]').describe(
    'The alert services that are related to this resource.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'monitors?': type('string[]').describe('The monitors that are associated with this partition.'),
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  'teamInvitations?': type('string[]').describe(
    'The team invitations that are related to this resource.',
  ),
  'teamMembers?': type('string[]').describe('The team members of this resource.'),
})
  .describe(
    'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
  )
  .configure({ ref: 'Partition-get' })

export type PartitionGet = typeof PartitionGetSchema.infer

export const PartitionPostSchema = type({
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
})
  .describe(
    'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
  )
  .configure({ ref: 'Partition-post' })

export type PartitionPost = typeof PartitionPostSchema.infer

export const PartitionPutSchema = type({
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
})
  .describe(
    'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
  )
  .configure({ ref: 'Partition-put' })

export type PartitionPut = typeof PartitionPutSchema.infer

export const PartitionJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'alertServices?': type('string[]').describe(
    'The alert services that are related to this resource.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'monitors?': type('string[]').describe('The monitors that are associated with this partition.'),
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  'teamInvitations?': type('string[]').describe(
    'The team invitations that are related to this resource.',
  ),
  'teamMembers?': type('string[]').describe('The team members of this resource.'),
})
  .describe(
    'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
  )
  .configure({ ref: 'Partition.jsonld-get' })

export type PartitionJsonldGet = typeof PartitionJsonldGetSchema.infer

export const PartitionJsonldPostSchema = type({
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
})
  .describe(
    'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
  )
  .configure({ ref: 'Partition.jsonld-post' })

export type PartitionJsonldPost = typeof PartitionJsonldPostSchema.infer

export const PartitionJsonldPutSchema = type({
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
})
  .describe(
    'The Partition resource is a collection of siloed monitor and alert environments in the user account.',
  )
  .configure({ ref: 'Partition.jsonld-put' })

export type PartitionJsonldPut = typeof PartitionJsonldPutSchema.infer

export const PingGetSchema = type({
  'alertLogs?': type('string[]').describe(
    'The alert logs that are related to this resource instance.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type('string | null').describe(
    'User-provided string on which to segment and filter data. Max 50 characters.',
  ),
  'expectNextPingAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
    ),
  'expectNextPingAtEpoch?': type('number.integer | null').describe(
    'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
  ),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'ipAddress?': type('string | null').describe('The IP address where this resource originated.'),
  monitor: type('string').describe('The monitor that is related to this resource instance.'),
  'monitorStatusLog?': type('string | null').describe(
    'The monitor status that resulted from the ping.',
  ),
  'partition?': type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'pingCustomCode?': type('string | null').describe(
    'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
  ),
  'pingCustomPayload?': type('string | null').describe(
    "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
  ),
  'pingMethodCode?': type('string').describe('The method of the ping.'),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
})
  .describe(
    'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
  )
  .configure({ ref: 'Ping-get' })

export type PingGet = typeof PingGetSchema.infer

export const PingPostSchema = type({
  'expectNextPingAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
    ),
  'expectNextPingAtEpoch?': type('number.integer | null').describe(
    'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
  ),
  monitor: type('string').describe('The monitor that is related to this resource instance.'),
  'pingCustomCode?': type('string | null').describe(
    'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
  ),
  'pingCustomPayload?': type('string | null').describe(
    "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
  ),
})
  .describe(
    'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
  )
  .configure({ ref: 'Ping-post' })

export type PingPost = typeof PingPostSchema.infer

export const PingJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'alertLogs?': type('string[]').describe(
    'The alert logs that are related to this resource instance.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type('string | null').describe(
    'User-provided string on which to segment and filter data. Max 50 characters.',
  ),
  'expectNextPingAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
    ),
  'expectNextPingAtEpoch?': type('number.integer | null').describe(
    'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
  ),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'ipAddress?': type('string | null').describe('The IP address where this resource originated.'),
  monitor: type('string').describe('The monitor that is related to this resource instance.'),
  'monitorStatusLog?': type('string | null').describe(
    'The monitor status that resulted from the ping.',
  ),
  'partition?': type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'pingCustomCode?': type('string | null').describe(
    'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
  ),
  'pingCustomPayload?': type('string | null').describe(
    "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
  ),
  'pingMethodCode?': type('string').describe('The method of the ping.'),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
})
  .describe(
    'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
  )
  .configure({ ref: 'Ping.jsonld-get' })

export type PingJsonldGet = typeof PingJsonldGetSchema.infer

export const PingJsonldPostSchema = type({
  'expectNextPingAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When to expect the next ping for a Last Ping monitor type. This date-time is always interpreted to be in the timezone of the monitor. Any UTC offset is ignored. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
    ),
  'expectNextPingAtEpoch?': type('number.integer | null').describe(
    'When to expect the next ping for a Last Ping monitor type, expressed in epoch timestamp format. Supply either "expectNextPingAt", or "expectNextPingAtEpoch", or a X_NEXT_PING request header, not more than one of those options. Must be blank for other monitor types.',
  ),
  monitor: type('string').describe('The monitor that is related to this resource instance.'),
  'pingCustomCode?': type('string | null').describe(
    'The client-supplied custom code that is appended to the ping. Only the first 10 characters are used and saved.',
  ),
  'pingCustomPayload?': type('string | null').describe(
    "The client-supplied custom payload that is saved with the ping. Only the first 100 characters are saved. This value overrides the value of an monitor's alert payload, if the ping results in an alert.",
  ),
})
  .describe(
    'The Ping resource is a collection of pings that have been sent to monitors in the user account.',
  )
  .configure({ ref: 'Ping.jsonld-post' })

export type PingJsonldPost = typeof PingJsonldPostSchema.infer

export const PingMethodCodeGetSchema = type({ 'codeName?': 'string', 'id?': 'string' })
  .describe(
    'The PingMethodCode resource is a set of codes that describes the different methods of sending pings.',
  )
  .configure({ ref: 'PingMethodCode-get' })

export type PingMethodCodeGet = typeof PingMethodCodeGetSchema.infer

export const PingMethodCodeJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'codeName?': 'string',
  'id?': 'string',
})
  .describe(
    'The PingMethodCode resource is a set of codes that describes the different methods of sending pings.',
  )
  .configure({ ref: 'PingMethodCode.jsonld-get' })

export type PingMethodCodeJsonldGet = typeof PingMethodCodeJsonldGetSchema.infer

export const TeamInvitationGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  inviteeEmail: type('string.email | null').describe(
    'The email address of the person that is being invited.',
  ),
  inviteeFirstName: type('string | null').describe(
    'The first name of the person that is being invited.',
  ),
  inviteeLastName: type('string | null').describe(
    'The last name of the person that is being invited.',
  ),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  'statusAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the current status too effect. This date-time is in the UTC timezone. '),
  'teamInvitationStatus?': type('string').describe('The current status of the invitation.'),
  'teamMemberRoleCode?': type('string').describe('The role of the team member on the team.'),
})
  .describe(
    'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
  )
  .configure({ ref: 'TeamInvitation-get' })

export type TeamInvitationGet = typeof TeamInvitationGetSchema.infer

export const TeamInvitationPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  inviteeEmail: type('string.email | null').describe(
    'The email address of the person that is being invited.',
  ),
  inviteeFirstName: type('string | null').describe(
    'The first name of the person that is being invited.',
  ),
  inviteeLastName: type('string | null').describe(
    'The last name of the person that is being invited.',
  ),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'teamMemberRoleCode?': type('string').describe('The role of the team member on the team.'),
})
  .describe(
    'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
  )
  .configure({ ref: 'TeamInvitation-post' })

export type TeamInvitationPost = typeof TeamInvitationPostSchema.infer

export const TeamInvitationJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  inviteeEmail: type('string.email | null').describe(
    'The email address of the person that is being invited.',
  ),
  inviteeFirstName: type('string | null').describe(
    'The first name of the person that is being invited.',
  ),
  inviteeLastName: type('string | null').describe(
    'The last name of the person that is being invited.',
  ),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  'statusAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the current status too effect. This date-time is in the UTC timezone. '),
  'teamInvitationStatus?': type('string').describe('The current status of the invitation.'),
  'teamMemberRoleCode?': type('string').describe('The role of the team member on the team.'),
})
  .describe(
    'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
  )
  .configure({ ref: 'TeamInvitation.jsonld-get' })

export type TeamInvitationJsonldGet = typeof TeamInvitationJsonldGetSchema.infer

export const TeamInvitationJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  inviteeEmail: type('string.email | null').describe(
    'The email address of the person that is being invited.',
  ),
  inviteeFirstName: type('string | null').describe(
    'The first name of the person that is being invited.',
  ),
  inviteeLastName: type('string | null').describe(
    'The last name of the person that is being invited.',
  ),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'teamMemberRoleCode?': type('string').describe('The role of the team member on the team.'),
})
  .describe(
    'The TeamInvitation resource is a collection of invitations that have been sent to people to become team members of partitions.',
  )
  .configure({ ref: 'TeamInvitation.jsonld-post' })

export type TeamInvitationJsonldPost = typeof TeamInvitationJsonldPostSchema.infer

export const TeamMemberGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'partition?': type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  teamMemberRoleCode: type('string | null').describe('The role of the team member on the team.'),
  'userAccount?': type('string').describe('The user account that is related to this resource.'),
})
  .describe(
    'The TeamMember resource is a collection of active team members of the partitions in a user account.',
  )
  .configure({ ref: 'TeamMember-get' })

export type TeamMemberGet = typeof TeamMemberGetSchema.infer

export const TeamMemberPutSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  teamMemberRoleCode: type('string | null').describe('The role of the team member on the team.'),
})
  .describe(
    'The TeamMember resource is a collection of active team members of the partitions in a user account.',
  )
  .configure({ ref: 'TeamMember-put' })

export type TeamMemberPut = typeof TeamMemberPutSchema.infer

export const TeamMemberJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'partition?': type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  teamMemberRoleCode: type('string | null').describe('The role of the team member on the team.'),
  'userAccount?': type('string').describe('The user account that is related to this resource.'),
})
  .describe(
    'The TeamMember resource is a collection of active team members of the partitions in a user account.',
  )
  .configure({ ref: 'TeamMember.jsonld-get' })

export type TeamMemberJsonldGet = typeof TeamMemberJsonldGetSchema.infer

export const TeamMemberJsonldPutSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  teamMemberRoleCode: type('string | null').describe('The role of the team member on the team.'),
})
  .describe(
    'The TeamMember resource is a collection of active team members of the partitions in a user account.',
  )
  .configure({ ref: 'TeamMember.jsonld-put' })

export type TeamMemberJsonldPut = typeof TeamMemberJsonldPutSchema.infer

export const TeamMemberRoleCodeGetSchema = type({ 'codeDescription?': 'string', 'id?': 'string' })
  .describe(
    'The TeamMemberRoleCode resource is a set of codes that describes the different roles that can be assigned to team members of partitions.',
  )
  .configure({ ref: 'TeamMemberRoleCode-get' })

export type TeamMemberRoleCodeGet = typeof TeamMemberRoleCodeGetSchema.infer

export const TeamMemberRoleCodeJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'codeDescription?': 'string',
  'id?': 'string',
})
  .describe(
    'The TeamMemberRoleCode resource is a set of codes that describes the different roles that can be assigned to team members of partitions.',
  )
  .configure({ ref: 'TeamMemberRoleCode.jsonld-get' })

export type TeamMemberRoleCodeJsonldGet = typeof TeamMemberRoleCodeJsonldGetSchema.infer

export const TimezoneCodeGetSchema = type({
  'codeName?': type('string').describe('The name of the code.'),
  'id?': type('string | null').describe('The unique identifier of the resource instance.'),
  'offsetFromUtc?': type('number').describe('The numeric offset from the UTC timezone.'),
  'timezoneDateString?': type('string').describe(
    'The text offset from the UTC timezone that forms part of the ISO 8601 date time format.',
  ),
})
  .describe(
    'The TimezoneCode resource is a set of codes that describes the different international timezones.',
  )
  .configure({ ref: 'TimezoneCode-get' })

export type TimezoneCodeGet = typeof TimezoneCodeGetSchema.infer

export const TimezoneCodeJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'codeName?': type('string').describe('The name of the code.'),
  'id?': type('string | null').describe('The unique identifier of the resource instance.'),
  'offsetFromUtc?': type('number').describe('The numeric offset from the UTC timezone.'),
  'timezoneDateString?': type('string').describe(
    'The text offset from the UTC timezone that forms part of the ISO 8601 date time format.',
  ),
})
  .describe(
    'The TimezoneCode resource is a set of codes that describes the different international timezones.',
  )
  .configure({ ref: 'TimezoneCode.jsonld-get' })

export type TimezoneCodeJsonldGet = typeof TimezoneCodeJsonldGetSchema.infer

export const TransportAlertaGetSchema = type({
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
  )
  .configure({ ref: 'TransportAlerta-get' })

export type TransportAlertaGet = typeof TransportAlertaGetSchema.infer

export const TransportAlertaPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
  )
  .configure({ ref: 'TransportAlerta-post' })

export type TransportAlertaPost = typeof TransportAlertaPostSchema.infer

export const TransportAlertaPutSchema = type({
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
})
  .describe(
    'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
  )
  .configure({ ref: 'TransportAlerta-put' })

export type TransportAlertaPut = typeof TransportAlertaPutSchema.infer

export const TransportAlertaJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
  )
  .configure({ ref: 'TransportAlerta.jsonld-get' })

export type TransportAlertaJsonldGet = typeof TransportAlertaJsonldGetSchema.infer

export const TransportAlertaJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
  )
  .configure({ ref: 'TransportAlerta.jsonld-post' })

export type TransportAlertaJsonldPost = typeof TransportAlertaJsonldPostSchema.infer

export const TransportAlertaJsonldPutSchema = type({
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
})
  .describe(
    'The TransportAlerta resource is a collection of transports that carry dispatched alerts to the external Alerta service.',
  )
  .configure({ ref: 'TransportAlerta.jsonld-put' })

export type TransportAlertaJsonldPut = typeof TransportAlertaJsonldPutSchema.infer

export const TransportAllMySmsGetSchema = type({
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
  )
  .configure({ ref: 'TransportAllMySms-get' })

export type TransportAllMySmsGet = typeof TransportAllMySmsGetSchema.infer

export const TransportAllMySmsPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
  )
  .configure({ ref: 'TransportAllMySms-post' })

export type TransportAllMySmsPost = typeof TransportAllMySmsPostSchema.infer

export const TransportAllMySmsPutSchema = type({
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
})
  .describe(
    'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
  )
  .configure({ ref: 'TransportAllMySms-put' })

export type TransportAllMySmsPut = typeof TransportAllMySmsPutSchema.infer

export const TransportAllMySmsJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
  )
  .configure({ ref: 'TransportAllMySms.jsonld-get' })

export type TransportAllMySmsJsonldGet = typeof TransportAllMySmsJsonldGetSchema.infer

export const TransportAllMySmsJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
  )
  .configure({ ref: 'TransportAllMySms.jsonld-post' })

export type TransportAllMySmsJsonldPost = typeof TransportAllMySmsJsonldPostSchema.infer

export const TransportAllMySmsJsonldPutSchema = type({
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
})
  .describe(
    'The TransportAllMySms resource is a collection of transports that carry dispatched alerts to the external Allmysms service.',
  )
  .configure({ ref: 'TransportAllMySms.jsonld-put' })

export type TransportAllMySmsJsonldPut = typeof TransportAllMySmsJsonldPutSchema.infer

export const TransportAmazonSnsGetSchema = type({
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
  )
  .configure({ ref: 'TransportAmazonSns-get' })

export type TransportAmazonSnsGet = typeof TransportAmazonSnsGetSchema.infer

export const TransportAmazonSnsPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
  )
  .configure({ ref: 'TransportAmazonSns-post' })

export type TransportAmazonSnsPost = typeof TransportAmazonSnsPostSchema.infer

export const TransportAmazonSnsPutSchema = type({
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
})
  .describe(
    'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
  )
  .configure({ ref: 'TransportAmazonSns-put' })

export type TransportAmazonSnsPut = typeof TransportAmazonSnsPutSchema.infer

export const TransportAmazonSnsJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
  )
  .configure({ ref: 'TransportAmazonSns.jsonld-get' })

export type TransportAmazonSnsJsonldGet = typeof TransportAmazonSnsJsonldGetSchema.infer

export const TransportAmazonSnsJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
  )
  .configure({ ref: 'TransportAmazonSns.jsonld-post' })

export type TransportAmazonSnsJsonldPost = typeof TransportAmazonSnsJsonldPostSchema.infer

export const TransportAmazonSnsJsonldPutSchema = type({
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
})
  .describe(
    'The TransportAmazonSns resource is a collection of transports that carry dispatched alerts to the external Amazon SNS service.',
  )
  .configure({ ref: 'TransportAmazonSns.jsonld-put' })

export type TransportAmazonSnsJsonldPut = typeof TransportAmazonSnsJsonldPutSchema.infer

export const TransportBandwidthGetSchema = type({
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
  )
  .configure({ ref: 'TransportBandwidth-get' })

export type TransportBandwidthGet = typeof TransportBandwidthGetSchema.infer

export const TransportBandwidthPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
  )
  .configure({ ref: 'TransportBandwidth-post' })

export type TransportBandwidthPost = typeof TransportBandwidthPostSchema.infer

export const TransportBandwidthPutSchema = type({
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
})
  .describe(
    'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
  )
  .configure({ ref: 'TransportBandwidth-put' })

export type TransportBandwidthPut = typeof TransportBandwidthPutSchema.infer

export const TransportBandwidthJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
  )
  .configure({ ref: 'TransportBandwidth.jsonld-get' })

export type TransportBandwidthJsonldGet = typeof TransportBandwidthJsonldGetSchema.infer

export const TransportBandwidthJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
  )
  .configure({ ref: 'TransportBandwidth.jsonld-post' })

export type TransportBandwidthJsonldPost = typeof TransportBandwidthJsonldPostSchema.infer

export const TransportBandwidthJsonldPutSchema = type({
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
})
  .describe(
    'The TransportBandwidth resource is a collection of transports that carry dispatched alerts to the external Bandwidth service.',
  )
  .configure({ ref: 'TransportBandwidth.jsonld-put' })

export type TransportBandwidthJsonldPut = typeof TransportBandwidthJsonldPutSchema.infer

export const TransportChatworkGetSchema = type({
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
  )
  .configure({ ref: 'TransportChatwork-get' })

export type TransportChatworkGet = typeof TransportChatworkGetSchema.infer

export const TransportChatworkPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
  )
  .configure({ ref: 'TransportChatwork-post' })

export type TransportChatworkPost = typeof TransportChatworkPostSchema.infer

export const TransportChatworkPutSchema = type({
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
})
  .describe(
    'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
  )
  .configure({ ref: 'TransportChatwork-put' })

export type TransportChatworkPut = typeof TransportChatworkPutSchema.infer

export const TransportChatworkJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
  )
  .configure({ ref: 'TransportChatwork.jsonld-get' })

export type TransportChatworkJsonldGet = typeof TransportChatworkJsonldGetSchema.infer

export const TransportChatworkJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
  )
  .configure({ ref: 'TransportChatwork.jsonld-post' })

export type TransportChatworkJsonldPost = typeof TransportChatworkJsonldPostSchema.infer

export const TransportChatworkJsonldPutSchema = type({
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
})
  .describe(
    'The TransportChatwork resource is a collection of transports that carry dispatched alerts to the external Chatwork service.',
  )
  .configure({ ref: 'TransportChatwork.jsonld-put' })

export type TransportChatworkJsonldPut = typeof TransportChatworkJsonldPutSchema.infer

export const TransportClickSendGetSchema = type({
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
    .describe('The from email value where replies must be emailed for the ClickSend service.'),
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
  )
  .configure({ ref: 'TransportClickSend-get' })

export type TransportClickSendGet = typeof TransportClickSendGetSchema.infer

export const TransportClickSendPostSchema = type({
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
    .describe('The from email value where replies must be emailed for the ClickSend service.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
  )
  .configure({ ref: 'TransportClickSend-post' })

export type TransportClickSendPost = typeof TransportClickSendPostSchema.infer

export const TransportClickSendPutSchema = type({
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
    .describe('The from email value where replies must be emailed for the ClickSend service.'),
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
})
  .describe(
    'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
  )
  .configure({ ref: 'TransportClickSend-put' })

export type TransportClickSendPut = typeof TransportClickSendPutSchema.infer

export const TransportClickSendJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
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
    .describe('The from email value where replies must be emailed for the ClickSend service.'),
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
  )
  .configure({ ref: 'TransportClickSend.jsonld-get' })

export type TransportClickSendJsonldGet = typeof TransportClickSendJsonldGetSchema.infer

export const TransportClickSendJsonldPostSchema = type({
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
    .describe('The from email value where replies must be emailed for the ClickSend service.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
  )
  .configure({ ref: 'TransportClickSend.jsonld-post' })

export type TransportClickSendJsonldPost = typeof TransportClickSendJsonldPostSchema.infer

export const TransportClickSendJsonldPutSchema = type({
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
    .describe('The from email value where replies must be emailed for the ClickSend service.'),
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
})
  .describe(
    'The TransportClickSend resource is a collection of transports that carry dispatched alerts to the external ClickSend service.',
  )
  .configure({ ref: 'TransportClickSend.jsonld-put' })

export type TransportClickSendJsonldPut = typeof TransportClickSendJsonldPutSchema.infer

export const TransportClickatellGetSchema = type({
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
  )
  .configure({ ref: 'TransportClickatell-get' })

export type TransportClickatellGet = typeof TransportClickatellGetSchema.infer

export const TransportClickatellPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
  )
  .configure({ ref: 'TransportClickatell-post' })

export type TransportClickatellPost = typeof TransportClickatellPostSchema.infer

export const TransportClickatellPutSchema = type({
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
})
  .describe(
    'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
  )
  .configure({ ref: 'TransportClickatell-put' })

export type TransportClickatellPut = typeof TransportClickatellPutSchema.infer

export const TransportClickatellJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
  )
  .configure({ ref: 'TransportClickatell.jsonld-get' })

export type TransportClickatellJsonldGet = typeof TransportClickatellJsonldGetSchema.infer

export const TransportClickatellJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
  )
  .configure({ ref: 'TransportClickatell.jsonld-post' })

export type TransportClickatellJsonldPost = typeof TransportClickatellJsonldPostSchema.infer

export const TransportClickatellJsonldPutSchema = type({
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
})
  .describe(
    'The TransportClickatell resource is a collection of transports that carry dispatched alerts to the external Clickatell service.',
  )
  .configure({ ref: 'TransportClickatell.jsonld-put' })

export type TransportClickatellJsonldPut = typeof TransportClickatellJsonldPutSchema.infer

export const TransportContactEveryoneGetSchema = type({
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
  )
  .configure({ ref: 'TransportContactEveryone-get' })

export type TransportContactEveryoneGet = typeof TransportContactEveryoneGetSchema.infer

export const TransportContactEveryonePostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
  )
  .configure({ ref: 'TransportContactEveryone-post' })

export type TransportContactEveryonePost = typeof TransportContactEveryonePostSchema.infer

export const TransportContactEveryonePutSchema = type({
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
})
  .describe(
    'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
  )
  .configure({ ref: 'TransportContactEveryone-put' })

export type TransportContactEveryonePut = typeof TransportContactEveryonePutSchema.infer

export const TransportContactEveryoneJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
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
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
  )
  .configure({ ref: 'TransportContactEveryone.jsonld-get' })

export type TransportContactEveryoneJsonldGet = typeof TransportContactEveryoneJsonldGetSchema.infer

export const TransportContactEveryoneJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
  )
  .configure({ ref: 'TransportContactEveryone.jsonld-post' })

export type TransportContactEveryoneJsonldPost =
  typeof TransportContactEveryoneJsonldPostSchema.infer

export const TransportContactEveryoneJsonldPutSchema = type({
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
})
  .describe(
    'The TransportContactEveryone resource is a collection of transports that carry dispatched alerts to the external Contact Everyone service.',
  )
  .configure({ ref: 'TransportContactEveryone.jsonld-put' })

export type TransportContactEveryoneJsonldPut = typeof TransportContactEveryoneJsonldPutSchema.infer

export const TransportDiscordGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
  )
  .configure({ ref: 'TransportDiscord-get' })

export type TransportDiscordGet = typeof TransportDiscordGetSchema.infer

export const TransportDiscordPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
  )
  .configure({ ref: 'TransportDiscord-post' })

export type TransportDiscordPost = typeof TransportDiscordPostSchema.infer

export const TransportDiscordPutSchema = type({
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
})
  .describe(
    'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
  )
  .configure({ ref: 'TransportDiscord-put' })

export type TransportDiscordPut = typeof TransportDiscordPutSchema.infer

export const TransportDiscordJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
  )
  .configure({ ref: 'TransportDiscord.jsonld-get' })

export type TransportDiscordJsonldGet = typeof TransportDiscordJsonldGetSchema.infer

export const TransportDiscordJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
  )
  .configure({ ref: 'TransportDiscord.jsonld-post' })

export type TransportDiscordJsonldPost = typeof TransportDiscordJsonldPostSchema.infer

export const TransportDiscordJsonldPutSchema = type({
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
})
  .describe(
    'The TransportDiscord resource is a collection of transports that carry dispatched alerts to the external Discord service.',
  )
  .configure({ ref: 'TransportDiscord.jsonld-put' })

export type TransportDiscordJsonldPut = typeof TransportDiscordJsonldPutSchema.infer

export const TransportEmailGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  emailPort: type('number.integer > 0 | null').describe('The port for the SMTP Email service.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
  )
  .configure({ ref: 'TransportEmail-get' })

export type TransportEmailGet = typeof TransportEmailGetSchema.infer

export const TransportEmailPostSchema = type({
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
  emailPort: type('number.integer > 0 | null').describe('The port for the SMTP Email service.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
  )
  .configure({ ref: 'TransportEmail-post' })

export type TransportEmailPost = typeof TransportEmailPostSchema.infer

export const TransportEmailPutSchema = type({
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
  emailPort: type('number.integer > 0 | null').describe('The port for the SMTP Email service.'),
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
})
  .describe(
    'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
  )
  .configure({ ref: 'TransportEmail-put' })

export type TransportEmailPut = typeof TransportEmailPutSchema.infer

export const TransportEmailJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  emailPort: type('number.integer > 0 | null').describe('The port for the SMTP Email service.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
  )
  .configure({ ref: 'TransportEmail.jsonld-get' })

export type TransportEmailJsonldGet = typeof TransportEmailJsonldGetSchema.infer

export const TransportEmailJsonldPostSchema = type({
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
  emailPort: type('number.integer > 0 | null').describe('The port for the SMTP Email service.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
  )
  .configure({ ref: 'TransportEmail.jsonld-post' })

export type TransportEmailJsonldPost = typeof TransportEmailJsonldPostSchema.infer

export const TransportEmailJsonldPutSchema = type({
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
  emailPort: type('number.integer > 0 | null').describe('The port for the SMTP Email service.'),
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
})
  .describe(
    'The TransportEmail resource is a collection of transports that carry dispatched alerts to external SMTP email services.',
  )
  .configure({ ref: 'TransportEmail.jsonld-put' })

export type TransportEmailJsonldPut = typeof TransportEmailJsonldPutSchema.infer

export const TransportEngagespotGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
  )
  .configure({ ref: 'TransportEngagespot-get' })

export type TransportEngagespotGet = typeof TransportEngagespotGetSchema.infer

export const TransportEngagespotPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
  )
  .configure({ ref: 'TransportEngagespot-post' })

export type TransportEngagespotPost = typeof TransportEngagespotPostSchema.infer

export const TransportEngagespotPutSchema = type({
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
})
  .describe(
    'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
  )
  .configure({ ref: 'TransportEngagespot-put' })

export type TransportEngagespotPut = typeof TransportEngagespotPutSchema.infer

export const TransportEngagespotJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
  )
  .configure({ ref: 'TransportEngagespot.jsonld-get' })

export type TransportEngagespotJsonldGet = typeof TransportEngagespotJsonldGetSchema.infer

export const TransportEngagespotJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
  )
  .configure({ ref: 'TransportEngagespot.jsonld-post' })

export type TransportEngagespotJsonldPost = typeof TransportEngagespotJsonldPostSchema.infer

export const TransportEngagespotJsonldPutSchema = type({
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
})
  .describe(
    'The TransportEngagespot resource is a collection of transports that carry dispatched alerts to the external EngageSpot service.',
  )
  .configure({ ref: 'TransportEngagespot.jsonld-put' })

export type TransportEngagespotJsonldPut = typeof TransportEngagespotJsonldPutSchema.infer

export const TransportEsendexGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
  )
  .configure({ ref: 'TransportEsendex-get' })

export type TransportEsendexGet = typeof TransportEsendexGetSchema.infer

export const TransportEsendexPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
  )
  .configure({ ref: 'TransportEsendex-post' })

export type TransportEsendexPost = typeof TransportEsendexPostSchema.infer

export const TransportEsendexPutSchema = type({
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
})
  .describe(
    'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
  )
  .configure({ ref: 'TransportEsendex-put' })

export type TransportEsendexPut = typeof TransportEsendexPutSchema.infer

export const TransportEsendexJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
  )
  .configure({ ref: 'TransportEsendex.jsonld-get' })

export type TransportEsendexJsonldGet = typeof TransportEsendexJsonldGetSchema.infer

export const TransportEsendexJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
  )
  .configure({ ref: 'TransportEsendex.jsonld-post' })

export type TransportEsendexJsonldPost = typeof TransportEsendexJsonldPostSchema.infer

export const TransportEsendexJsonldPutSchema = type({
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
})
  .describe(
    'The TransportEsendex resource is a collection of transports that carry dispatched alerts to the external Esendex service.',
  )
  .configure({ ref: 'TransportEsendex.jsonld-put' })

export type TransportEsendexJsonldPut = typeof TransportEsendexJsonldPutSchema.infer

export const TransportExpoGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
  )
  .configure({ ref: 'TransportExpo-get' })

export type TransportExpoGet = typeof TransportExpoGetSchema.infer

export const TransportExpoPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
  )
  .configure({ ref: 'TransportExpo-post' })

export type TransportExpoPost = typeof TransportExpoPostSchema.infer

export const TransportExpoPutSchema = type({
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
})
  .describe(
    'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
  )
  .configure({ ref: 'TransportExpo-put' })

export type TransportExpoPut = typeof TransportExpoPutSchema.infer

export const TransportExpoJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
  )
  .configure({ ref: 'TransportExpo.jsonld-get' })

export type TransportExpoJsonldGet = typeof TransportExpoJsonldGetSchema.infer

export const TransportExpoJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
  )
  .configure({ ref: 'TransportExpo.jsonld-post' })

export type TransportExpoJsonldPost = typeof TransportExpoJsonldPostSchema.infer

export const TransportExpoJsonldPutSchema = type({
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
})
  .describe(
    'The TransportExpo resource is a collection of transports that carry dispatched alerts to the external Expo service.',
  )
  .configure({ ref: 'TransportExpo.jsonld-put' })

export type TransportExpoJsonldPut = typeof TransportExpoJsonldPutSchema.infer

export const TransportFirebaseGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
  )
  .configure({ ref: 'TransportFirebase-get' })

export type TransportFirebaseGet = typeof TransportFirebaseGetSchema.infer

export const TransportFirebasePostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
  )
  .configure({ ref: 'TransportFirebase-post' })

export type TransportFirebasePost = typeof TransportFirebasePostSchema.infer

export const TransportFirebasePutSchema = type({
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
})
  .describe(
    'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
  )
  .configure({ ref: 'TransportFirebase-put' })

export type TransportFirebasePut = typeof TransportFirebasePutSchema.infer

export const TransportFirebaseJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
  )
  .configure({ ref: 'TransportFirebase.jsonld-get' })

export type TransportFirebaseJsonldGet = typeof TransportFirebaseJsonldGetSchema.infer

export const TransportFirebaseJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
  )
  .configure({ ref: 'TransportFirebase.jsonld-post' })

export type TransportFirebaseJsonldPost = typeof TransportFirebaseJsonldPostSchema.infer

export const TransportFirebaseJsonldPutSchema = type({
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
})
  .describe(
    'The TransportFirebase resource is a collection of transports that carry dispatched alerts to the external Firebase service.',
  )
  .configure({ ref: 'TransportFirebase.jsonld-put' })

export type TransportFirebaseJsonldPut = typeof TransportFirebaseJsonldPutSchema.infer

export const TransportFortySixElksGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
  )
  .configure({ ref: 'TransportFortySixElks-get' })

export type TransportFortySixElksGet = typeof TransportFortySixElksGetSchema.infer

export const TransportFortySixElksPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
  )
  .configure({ ref: 'TransportFortySixElks-post' })

export type TransportFortySixElksPost = typeof TransportFortySixElksPostSchema.infer

export const TransportFortySixElksPutSchema = type({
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
})
  .describe(
    'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
  )
  .configure({ ref: 'TransportFortySixElks-put' })

export type TransportFortySixElksPut = typeof TransportFortySixElksPutSchema.infer

export const TransportFortySixElksJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
  )
  .configure({ ref: 'TransportFortySixElks.jsonld-get' })

export type TransportFortySixElksJsonldGet = typeof TransportFortySixElksJsonldGetSchema.infer

export const TransportFortySixElksJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
  )
  .configure({ ref: 'TransportFortySixElks.jsonld-post' })

export type TransportFortySixElksJsonldPost = typeof TransportFortySixElksJsonldPostSchema.infer

export const TransportFortySixElksJsonldPutSchema = type({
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
})
  .describe(
    'The TransportFortySixElks resource is a collection of transports that carry dispatched alerts to the external 46elks service.',
  )
  .configure({ ref: 'TransportFortySixElks.jsonld-put' })

export type TransportFortySixElksJsonldPut = typeof TransportFortySixElksJsonldPutSchema.infer

export const TransportFreeMobileGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
  )
  .configure({ ref: 'TransportFreeMobile-get' })

export type TransportFreeMobileGet = typeof TransportFreeMobileGetSchema.infer

export const TransportFreeMobilePostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
  )
  .configure({ ref: 'TransportFreeMobile-post' })

export type TransportFreeMobilePost = typeof TransportFreeMobilePostSchema.infer

export const TransportFreeMobilePutSchema = type({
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
})
  .describe(
    'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
  )
  .configure({ ref: 'TransportFreeMobile-put' })

export type TransportFreeMobilePut = typeof TransportFreeMobilePutSchema.infer

export const TransportFreeMobileJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
  )
  .configure({ ref: 'TransportFreeMobile.jsonld-get' })

export type TransportFreeMobileJsonldGet = typeof TransportFreeMobileJsonldGetSchema.infer

export const TransportFreeMobileJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
  )
  .configure({ ref: 'TransportFreeMobile.jsonld-post' })

export type TransportFreeMobileJsonldPost = typeof TransportFreeMobileJsonldPostSchema.infer

export const TransportFreeMobileJsonldPutSchema = type({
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
})
  .describe(
    'The TransportFreeMobile resource is a collection of transports that carry dispatched alerts to the external Free Mobile service.',
  )
  .configure({ ref: 'TransportFreeMobile.jsonld-put' })

export type TransportFreeMobileJsonldPut = typeof TransportFreeMobileJsonldPutSchema.infer

export const TransportFreshdeskGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
  )
  .configure({ ref: 'TransportFreshdesk-get' })

export type TransportFreshdeskGet = typeof TransportFreshdeskGetSchema.infer

export const TransportFreshdeskPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
  )
  .configure({ ref: 'TransportFreshdesk-post' })

export type TransportFreshdeskPost = typeof TransportFreshdeskPostSchema.infer

export const TransportFreshdeskPutSchema = type({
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
})
  .describe(
    'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
  )
  .configure({ ref: 'TransportFreshdesk-put' })

export type TransportFreshdeskPut = typeof TransportFreshdeskPutSchema.infer

export const TransportFreshdeskJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
  )
  .configure({ ref: 'TransportFreshdesk.jsonld-get' })

export type TransportFreshdeskJsonldGet = typeof TransportFreshdeskJsonldGetSchema.infer

export const TransportFreshdeskJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
  )
  .configure({ ref: 'TransportFreshdesk.jsonld-post' })

export type TransportFreshdeskJsonldPost = typeof TransportFreshdeskJsonldPostSchema.infer

export const TransportFreshdeskJsonldPutSchema = type({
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
})
  .describe(
    'The TransportFreshdesk resource is a collection of transports that carry dispatched alerts to the external Freshdesk service.',
  )
  .configure({ ref: 'TransportFreshdesk.jsonld-put' })

export type TransportFreshdeskJsonldPut = typeof TransportFreshdeskJsonldPutSchema.infer

export const TransportGatewayApiGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
  )
  .configure({ ref: 'TransportGatewayApi-get' })

export type TransportGatewayApiGet = typeof TransportGatewayApiGetSchema.infer

export const TransportGatewayApiPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
  )
  .configure({ ref: 'TransportGatewayApi-post' })

export type TransportGatewayApiPost = typeof TransportGatewayApiPostSchema.infer

export const TransportGatewayApiPutSchema = type({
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
})
  .describe(
    'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
  )
  .configure({ ref: 'TransportGatewayApi-put' })

export type TransportGatewayApiPut = typeof TransportGatewayApiPutSchema.infer

export const TransportGatewayApiJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
  )
  .configure({ ref: 'TransportGatewayApi.jsonld-get' })

export type TransportGatewayApiJsonldGet = typeof TransportGatewayApiJsonldGetSchema.infer

export const TransportGatewayApiJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
  )
  .configure({ ref: 'TransportGatewayApi.jsonld-post' })

export type TransportGatewayApiJsonldPost = typeof TransportGatewayApiJsonldPostSchema.infer

export const TransportGatewayApiJsonldPutSchema = type({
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
})
  .describe(
    'The TransportGatewayApi resource is a collection of transports that carry dispatched alerts to the external GatewayAPI service.',
  )
  .configure({ ref: 'TransportGatewayApi.jsonld-put' })

export type TransportGatewayApiJsonldPut = typeof TransportGatewayApiJsonldPutSchema.infer

export const TransportGitterGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
  )
  .configure({ ref: 'TransportGitter-get' })

export type TransportGitterGet = typeof TransportGitterGetSchema.infer

export const TransportGitterPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
  )
  .configure({ ref: 'TransportGitter-post' })

export type TransportGitterPost = typeof TransportGitterPostSchema.infer

export const TransportGitterPutSchema = type({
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
})
  .describe(
    'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
  )
  .configure({ ref: 'TransportGitter-put' })

export type TransportGitterPut = typeof TransportGitterPutSchema.infer

export const TransportGitterJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
  )
  .configure({ ref: 'TransportGitter.jsonld-get' })

export type TransportGitterJsonldGet = typeof TransportGitterJsonldGetSchema.infer

export const TransportGitterJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
  )
  .configure({ ref: 'TransportGitter.jsonld-post' })

export type TransportGitterJsonldPost = typeof TransportGitterJsonldPostSchema.infer

export const TransportGitterJsonldPutSchema = type({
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
})
  .describe(
    'The TransportGitter resource is a collection of transports that carry dispatched alerts to the external Gitter service.',
  )
  .configure({ ref: 'TransportGitter.jsonld-put' })

export type TransportGitterJsonldPut = typeof TransportGitterJsonldPutSchema.infer

export const TransportGoogleChatGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
  )
  .configure({ ref: 'TransportGoogleChat-get' })

export type TransportGoogleChatGet = typeof TransportGoogleChatGetSchema.infer

export const TransportGoogleChatPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
  )
  .configure({ ref: 'TransportGoogleChat-post' })

export type TransportGoogleChatPost = typeof TransportGoogleChatPostSchema.infer

export const TransportGoogleChatPutSchema = type({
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
})
  .describe(
    'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
  )
  .configure({ ref: 'TransportGoogleChat-put' })

export type TransportGoogleChatPut = typeof TransportGoogleChatPutSchema.infer

export const TransportGoogleChatJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
  )
  .configure({ ref: 'TransportGoogleChat.jsonld-get' })

export type TransportGoogleChatJsonldGet = typeof TransportGoogleChatJsonldGetSchema.infer

export const TransportGoogleChatJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
  )
  .configure({ ref: 'TransportGoogleChat.jsonld-post' })

export type TransportGoogleChatJsonldPost = typeof TransportGoogleChatJsonldPostSchema.infer

export const TransportGoogleChatJsonldPutSchema = type({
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
})
  .describe(
    'The TransportGoogleChat resource is a collection of transports that carry dispatched alerts to the external Google Chat service.',
  )
  .configure({ ref: 'TransportGoogleChat.jsonld-put' })

export type TransportGoogleChatJsonldPut = typeof TransportGoogleChatJsonldPutSchema.infer

export const TransportGotifyGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
  )
  .configure({ ref: 'TransportGotify-get' })

export type TransportGotifyGet = typeof TransportGotifyGetSchema.infer

export const TransportGotifyPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
  )
  .configure({ ref: 'TransportGotify-post' })

export type TransportGotifyPost = typeof TransportGotifyPostSchema.infer

export const TransportGotifyPutSchema = type({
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
})
  .describe(
    'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
  )
  .configure({ ref: 'TransportGotify-put' })

export type TransportGotifyPut = typeof TransportGotifyPutSchema.infer

export const TransportGotifyJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
  )
  .configure({ ref: 'TransportGotify.jsonld-get' })

export type TransportGotifyJsonldGet = typeof TransportGotifyJsonldGetSchema.infer

export const TransportGotifyJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
  )
  .configure({ ref: 'TransportGotify.jsonld-post' })

export type TransportGotifyJsonldPost = typeof TransportGotifyJsonldPostSchema.infer

export const TransportGotifyJsonldPutSchema = type({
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
})
  .describe(
    'The TransportGotify resource is a collection of transports that carry dispatched alerts to the external Gotify service.',
  )
  .configure({ ref: 'TransportGotify.jsonld-put' })

export type TransportGotifyJsonldPut = typeof TransportGotifyJsonldPutSchema.infer

export const TransportHelpScoutGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
  )
  .configure({ ref: 'TransportHelpScout-get' })

export type TransportHelpScoutGet = typeof TransportHelpScoutGetSchema.infer

export const TransportHelpScoutPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
  )
  .configure({ ref: 'TransportHelpScout-post' })

export type TransportHelpScoutPost = typeof TransportHelpScoutPostSchema.infer

export const TransportHelpScoutPutSchema = type({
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
})
  .describe(
    'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
  )
  .configure({ ref: 'TransportHelpScout-put' })

export type TransportHelpScoutPut = typeof TransportHelpScoutPutSchema.infer

export const TransportHelpScoutJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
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
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
  )
  .configure({ ref: 'TransportHelpScout.jsonld-get' })

export type TransportHelpScoutJsonldGet = typeof TransportHelpScoutJsonldGetSchema.infer

export const TransportHelpScoutJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
  )
  .configure({ ref: 'TransportHelpScout.jsonld-post' })

export type TransportHelpScoutJsonldPost = typeof TransportHelpScoutJsonldPostSchema.infer

export const TransportHelpScoutJsonldPutSchema = type({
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
})
  .describe(
    'The TransportHelpScout resource is a collection of transports that carry dispatched alerts to the external HelpScout service.',
  )
  .configure({ ref: 'TransportHelpScout.jsonld-put' })

export type TransportHelpScoutJsonldPut = typeof TransportHelpScoutJsonldPutSchema.infer

export const TransportInfobipGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
  )
  .configure({ ref: 'TransportInfobip-get' })

export type TransportInfobipGet = typeof TransportInfobipGetSchema.infer

export const TransportInfobipPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
  )
  .configure({ ref: 'TransportInfobip-post' })

export type TransportInfobipPost = typeof TransportInfobipPostSchema.infer

export const TransportInfobipPutSchema = type({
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
})
  .describe(
    'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
  )
  .configure({ ref: 'TransportInfobip-put' })

export type TransportInfobipPut = typeof TransportInfobipPutSchema.infer

export const TransportInfobipJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
  )
  .configure({ ref: 'TransportInfobip.jsonld-get' })

export type TransportInfobipJsonldGet = typeof TransportInfobipJsonldGetSchema.infer

export const TransportInfobipJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
  )
  .configure({ ref: 'TransportInfobip.jsonld-post' })

export type TransportInfobipJsonldPost = typeof TransportInfobipJsonldPostSchema.infer

export const TransportInfobipJsonldPutSchema = type({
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
})
  .describe(
    'The TransportInfobip resource is a collection of transports that carry dispatched alerts to the external Infobip service.',
  )
  .configure({ ref: 'TransportInfobip.jsonld-put' })

export type TransportInfobipJsonldPut = typeof TransportInfobipJsonldPutSchema.infer

export const TransportIqsmsGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
  )
  .configure({ ref: 'TransportIqsms-get' })

export type TransportIqsmsGet = typeof TransportIqsmsGetSchema.infer

export const TransportIqsmsPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
  )
  .configure({ ref: 'TransportIqsms-post' })

export type TransportIqsmsPost = typeof TransportIqsmsPostSchema.infer

export const TransportIqsmsPutSchema = type({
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
})
  .describe(
    'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
  )
  .configure({ ref: 'TransportIqsms-put' })

export type TransportIqsmsPut = typeof TransportIqsmsPutSchema.infer

export const TransportIqsmsJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
  )
  .configure({ ref: 'TransportIqsms.jsonld-get' })

export type TransportIqsmsJsonldGet = typeof TransportIqsmsJsonldGetSchema.infer

export const TransportIqsmsJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
  )
  .configure({ ref: 'TransportIqsms.jsonld-post' })

export type TransportIqsmsJsonldPost = typeof TransportIqsmsJsonldPostSchema.infer

export const TransportIqsmsJsonldPutSchema = type({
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
})
  .describe(
    'The TransportIqsms resource is a collection of transports that carry dispatched alerts to the external Iqsms service.',
  )
  .configure({ ref: 'TransportIqsms.jsonld-put' })

export type TransportIqsmsJsonldPut = typeof TransportIqsmsJsonldPutSchema.infer

export const TransportKazInfoTehGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
  )
  .configure({ ref: 'TransportKazInfoTeh-get' })

export type TransportKazInfoTehGet = typeof TransportKazInfoTehGetSchema.infer

export const TransportKazInfoTehPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
  )
  .configure({ ref: 'TransportKazInfoTeh-post' })

export type TransportKazInfoTehPost = typeof TransportKazInfoTehPostSchema.infer

export const TransportKazInfoTehPutSchema = type({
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
})
  .describe(
    'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
  )
  .configure({ ref: 'TransportKazInfoTeh-put' })

export type TransportKazInfoTehPut = typeof TransportKazInfoTehPutSchema.infer

export const TransportKazInfoTehJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
  )
  .configure({ ref: 'TransportKazInfoTeh.jsonld-get' })

export type TransportKazInfoTehJsonldGet = typeof TransportKazInfoTehJsonldGetSchema.infer

export const TransportKazInfoTehJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
  )
  .configure({ ref: 'TransportKazInfoTeh.jsonld-post' })

export type TransportKazInfoTehJsonldPost = typeof TransportKazInfoTehJsonldPostSchema.infer

export const TransportKazInfoTehJsonldPutSchema = type({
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
})
  .describe(
    'The TransportKazInfoTeh resource is a collection of transports that carry dispatched alerts to the external KazInfoTeh service.',
  )
  .configure({ ref: 'TransportKazInfoTeh.jsonld-put' })

export type TransportKazInfoTehJsonldPut = typeof TransportKazInfoTehJsonldPutSchema.infer

export const TransportLightSmsGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
  )
  .configure({ ref: 'TransportLightSms-get' })

export type TransportLightSmsGet = typeof TransportLightSmsGetSchema.infer

export const TransportLightSmsPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
  )
  .configure({ ref: 'TransportLightSms-post' })

export type TransportLightSmsPost = typeof TransportLightSmsPostSchema.infer

export const TransportLightSmsPutSchema = type({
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
})
  .describe(
    'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
  )
  .configure({ ref: 'TransportLightSms-put' })

export type TransportLightSmsPut = typeof TransportLightSmsPutSchema.infer

export const TransportLightSmsJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
  )
  .configure({ ref: 'TransportLightSms.jsonld-get' })

export type TransportLightSmsJsonldGet = typeof TransportLightSmsJsonldGetSchema.infer

export const TransportLightSmsJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
  )
  .configure({ ref: 'TransportLightSms.jsonld-post' })

export type TransportLightSmsJsonldPost = typeof TransportLightSmsJsonldPostSchema.infer

export const TransportLightSmsJsonldPutSchema = type({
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
})
  .describe(
    'The TransportLightSms resource is a collection of transports that carry dispatched alerts to the external LightSMS service.',
  )
  .configure({ ref: 'TransportLightSms.jsonld-put' })

export type TransportLightSmsJsonldPut = typeof TransportLightSmsJsonldPutSchema.infer

export const TransportLineNotifyGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
  )
  .configure({ ref: 'TransportLineNotify-get' })

export type TransportLineNotifyGet = typeof TransportLineNotifyGetSchema.infer

export const TransportLineNotifyPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
  )
  .configure({ ref: 'TransportLineNotify-post' })

export type TransportLineNotifyPost = typeof TransportLineNotifyPostSchema.infer

export const TransportLineNotifyPutSchema = type({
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
})
  .describe(
    'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
  )
  .configure({ ref: 'TransportLineNotify-put' })

export type TransportLineNotifyPut = typeof TransportLineNotifyPutSchema.infer

export const TransportLineNotifyJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
  )
  .configure({ ref: 'TransportLineNotify.jsonld-get' })

export type TransportLineNotifyJsonldGet = typeof TransportLineNotifyJsonldGetSchema.infer

export const TransportLineNotifyJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
  )
  .configure({ ref: 'TransportLineNotify.jsonld-post' })

export type TransportLineNotifyJsonldPost = typeof TransportLineNotifyJsonldPostSchema.infer

export const TransportLineNotifyJsonldPutSchema = type({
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
})
  .describe(
    'The TransportLineNotify resource is a collection of transports that carry dispatched alerts to the external LINE Notify service.',
  )
  .configure({ ref: 'TransportLineNotify.jsonld-put' })

export type TransportLineNotifyJsonldPut = typeof TransportLineNotifyJsonldPutSchema.infer

export const TransportLinkedInGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
  )
  .configure({ ref: 'TransportLinkedIn-get' })

export type TransportLinkedInGet = typeof TransportLinkedInGetSchema.infer

export const TransportLinkedInPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
  )
  .configure({ ref: 'TransportLinkedIn-post' })

export type TransportLinkedInPost = typeof TransportLinkedInPostSchema.infer

export const TransportLinkedInPutSchema = type({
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
})
  .describe(
    'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
  )
  .configure({ ref: 'TransportLinkedIn-put' })

export type TransportLinkedInPut = typeof TransportLinkedInPutSchema.infer

export const TransportLinkedInJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
  )
  .configure({ ref: 'TransportLinkedIn.jsonld-get' })

export type TransportLinkedInJsonldGet = typeof TransportLinkedInJsonldGetSchema.infer

export const TransportLinkedInJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
  )
  .configure({ ref: 'TransportLinkedIn.jsonld-post' })

export type TransportLinkedInJsonldPost = typeof TransportLinkedInJsonldPostSchema.infer

export const TransportLinkedInJsonldPutSchema = type({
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
})
  .describe(
    'The TransportLinkedIn resource is a collection of transports that carry dispatched alerts to the external LinkedIn service.',
  )
  .configure({ ref: 'TransportLinkedIn.jsonld-put' })

export type TransportLinkedInJsonldPut = typeof TransportLinkedInJsonldPutSchema.infer

export const TransportMailjetGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
  )
  .configure({ ref: 'TransportMailjet-get' })

export type TransportMailjetGet = typeof TransportMailjetGetSchema.infer

export const TransportMailjetPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
  )
  .configure({ ref: 'TransportMailjet-post' })

export type TransportMailjetPost = typeof TransportMailjetPostSchema.infer

export const TransportMailjetPutSchema = type({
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
})
  .describe(
    'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
  )
  .configure({ ref: 'TransportMailjet-put' })

export type TransportMailjetPut = typeof TransportMailjetPutSchema.infer

export const TransportMailjetJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
  )
  .configure({ ref: 'TransportMailjet.jsonld-get' })

export type TransportMailjetJsonldGet = typeof TransportMailjetJsonldGetSchema.infer

export const TransportMailjetJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
  )
  .configure({ ref: 'TransportMailjet.jsonld-post' })

export type TransportMailjetJsonldPost = typeof TransportMailjetJsonldPostSchema.infer

export const TransportMailjetJsonldPutSchema = type({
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
})
  .describe(
    'The TransportMailjet resource is a collection of transports that carry dispatched alerts to the external MailJet service.',
  )
  .configure({ ref: 'TransportMailjet.jsonld-put' })

export type TransportMailjetJsonldPut = typeof TransportMailjetJsonldPutSchema.infer

export const TransportMastodonGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
  )
  .configure({ ref: 'TransportMastodon-get' })

export type TransportMastodonGet = typeof TransportMastodonGetSchema.infer

export const TransportMastodonPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
  )
  .configure({ ref: 'TransportMastodon-post' })

export type TransportMastodonPost = typeof TransportMastodonPostSchema.infer

export const TransportMastodonPutSchema = type({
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
})
  .describe(
    'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
  )
  .configure({ ref: 'TransportMastodon-put' })

export type TransportMastodonPut = typeof TransportMastodonPutSchema.infer

export const TransportMastodonJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
  )
  .configure({ ref: 'TransportMastodon.jsonld-get' })

export type TransportMastodonJsonldGet = typeof TransportMastodonJsonldGetSchema.infer

export const TransportMastodonJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
  )
  .configure({ ref: 'TransportMastodon.jsonld-post' })

export type TransportMastodonJsonldPost = typeof TransportMastodonJsonldPostSchema.infer

export const TransportMastodonJsonldPutSchema = type({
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
})
  .describe(
    'The TransportMastodon resource is a collection of transports that carry dispatched alerts to the external Mastodon service.',
  )
  .configure({ ref: 'TransportMastodon.jsonld-put' })

export type TransportMastodonJsonldPut = typeof TransportMastodonJsonldPutSchema.infer

export const TransportMattermostGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
  )
  .configure({ ref: 'TransportMattermost-get' })

export type TransportMattermostGet = typeof TransportMattermostGetSchema.infer

export const TransportMattermostPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
  )
  .configure({ ref: 'TransportMattermost-post' })

export type TransportMattermostPost = typeof TransportMattermostPostSchema.infer

export const TransportMattermostPutSchema = type({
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
})
  .describe(
    'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
  )
  .configure({ ref: 'TransportMattermost-put' })

export type TransportMattermostPut = typeof TransportMattermostPutSchema.infer

export const TransportMattermostJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
  )
  .configure({ ref: 'TransportMattermost.jsonld-get' })

export type TransportMattermostJsonldGet = typeof TransportMattermostJsonldGetSchema.infer

export const TransportMattermostJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
  )
  .configure({ ref: 'TransportMattermost.jsonld-post' })

export type TransportMattermostJsonldPost = typeof TransportMattermostJsonldPostSchema.infer

export const TransportMattermostJsonldPutSchema = type({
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
})
  .describe(
    'The TransportMattermost resource is a collection of transports that carry dispatched alerts to the external Mattermost service.',
  )
  .configure({ ref: 'TransportMattermost.jsonld-put' })

export type TransportMattermostJsonldPut = typeof TransportMattermostJsonldPutSchema.infer

export const TransportMercureGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  mercureHubJwtToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  )
    .or('null')
    .describe('The JWT token for the hub for the Mercure service. Stored in encrypted format.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
  )
  .configure({ ref: 'TransportMercure-get' })

export type TransportMercureGet = typeof TransportMercureGetSchema.infer

export const TransportMercurePostSchema = type({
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
    .describe('The JWT token for the hub for the Mercure service. Stored in encrypted format.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
  )
  .configure({ ref: 'TransportMercure-post' })

export type TransportMercurePost = typeof TransportMercurePostSchema.infer

export const TransportMercurePutSchema = type({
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
    .describe('The JWT token for the hub for the Mercure service. Stored in encrypted format.'),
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
})
  .describe(
    'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
  )
  .configure({ ref: 'TransportMercure-put' })

export type TransportMercurePut = typeof TransportMercurePutSchema.infer

export const TransportMercureJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  mercureHubJwtToken: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  )
    .or('null')
    .describe('The JWT token for the hub for the Mercure service. Stored in encrypted format.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
  )
  .configure({ ref: 'TransportMercure.jsonld-get' })

export type TransportMercureJsonldGet = typeof TransportMercureJsonldGetSchema.infer

export const TransportMercureJsonldPostSchema = type({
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
    .describe('The JWT token for the hub for the Mercure service. Stored in encrypted format.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
  )
  .configure({ ref: 'TransportMercure.jsonld-post' })

export type TransportMercureJsonldPost = typeof TransportMercureJsonldPostSchema.infer

export const TransportMercureJsonldPutSchema = type({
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
    .describe('The JWT token for the hub for the Mercure service. Stored in encrypted format.'),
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
})
  .describe(
    'The TransportMercure resource is a collection of transports that carry dispatched alerts to the external Mercure service.',
  )
  .configure({ ref: 'TransportMercure.jsonld-put' })

export type TransportMercureJsonldPut = typeof TransportMercureJsonldPutSchema.infer

export const TransportMessageBirdGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
  )
  .configure({ ref: 'TransportMessageBird-get' })

export type TransportMessageBirdGet = typeof TransportMessageBirdGetSchema.infer

export const TransportMessageBirdPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
  )
  .configure({ ref: 'TransportMessageBird-post' })

export type TransportMessageBirdPost = typeof TransportMessageBirdPostSchema.infer

export const TransportMessageBirdPutSchema = type({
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
})
  .describe(
    'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
  )
  .configure({ ref: 'TransportMessageBird-put' })

export type TransportMessageBirdPut = typeof TransportMessageBirdPutSchema.infer

export const TransportMessageBirdJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
  )
  .configure({ ref: 'TransportMessageBird.jsonld-get' })

export type TransportMessageBirdJsonldGet = typeof TransportMessageBirdJsonldGetSchema.infer

export const TransportMessageBirdJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
  )
  .configure({ ref: 'TransportMessageBird.jsonld-post' })

export type TransportMessageBirdJsonldPost = typeof TransportMessageBirdJsonldPostSchema.infer

export const TransportMessageBirdJsonldPutSchema = type({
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
})
  .describe(
    'The TransportMessageBird resource is a collection of transports that carry dispatched alerts to the external MessageBird service.',
  )
  .configure({ ref: 'TransportMessageBird.jsonld-put' })

export type TransportMessageBirdJsonldPut = typeof TransportMessageBirdJsonldPutSchema.infer

export const TransportMessageMediaGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
  )
  .configure({ ref: 'TransportMessageMedia-get' })

export type TransportMessageMediaGet = typeof TransportMessageMediaGetSchema.infer

export const TransportMessageMediaPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
  )
  .configure({ ref: 'TransportMessageMedia-post' })

export type TransportMessageMediaPost = typeof TransportMessageMediaPostSchema.infer

export const TransportMessageMediaPutSchema = type({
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
})
  .describe(
    'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
  )
  .configure({ ref: 'TransportMessageMedia-put' })

export type TransportMessageMediaPut = typeof TransportMessageMediaPutSchema.infer

export const TransportMessageMediaJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
  )
  .configure({ ref: 'TransportMessageMedia.jsonld-get' })

export type TransportMessageMediaJsonldGet = typeof TransportMessageMediaJsonldGetSchema.infer

export const TransportMessageMediaJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
  )
  .configure({ ref: 'TransportMessageMedia.jsonld-post' })

export type TransportMessageMediaJsonldPost = typeof TransportMessageMediaJsonldPostSchema.infer

export const TransportMessageMediaJsonldPutSchema = type({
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
})
  .describe(
    'The TransportMessageMedia resource is a collection of transports that carry dispatched alerts to the external MessageMedia service.',
  )
  .configure({ ref: 'TransportMessageMedia.jsonld-put' })

export type TransportMessageMediaJsonldPut = typeof TransportMessageMediaJsonldPutSchema.infer

export const TransportMicrosoftTeamsGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  microsoftTeamsPath: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  )
    .or('null')
    .describe(
      "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
    ),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
  )
  .configure({ ref: 'TransportMicrosoftTeams-get' })

export type TransportMicrosoftTeamsGet = typeof TransportMicrosoftTeamsGetSchema.infer

export const TransportMicrosoftTeamsPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
  )
  .configure({ ref: 'TransportMicrosoftTeams-post' })

export type TransportMicrosoftTeamsPost = typeof TransportMicrosoftTeamsPostSchema.infer

export const TransportMicrosoftTeamsPutSchema = type({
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
})
  .describe(
    'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
  )
  .configure({ ref: 'TransportMicrosoftTeams-put' })

export type TransportMicrosoftTeamsPut = typeof TransportMicrosoftTeamsPutSchema.infer

export const TransportMicrosoftTeamsJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  microsoftTeamsPath: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  )
    .or('null')
    .describe(
      "The path (has the following format: 'webhookb2/{uuid}@{uuid}/IncomingWebhook/{id}/{uuid}') for the Microsoft Teams service. Stored in encrypted format.",
    ),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
  )
  .configure({ ref: 'TransportMicrosoftTeams.jsonld-get' })

export type TransportMicrosoftTeamsJsonldGet = typeof TransportMicrosoftTeamsJsonldGetSchema.infer

export const TransportMicrosoftTeamsJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
  )
  .configure({ ref: 'TransportMicrosoftTeams.jsonld-post' })

export type TransportMicrosoftTeamsJsonldPost = typeof TransportMicrosoftTeamsJsonldPostSchema.infer

export const TransportMicrosoftTeamsJsonldPutSchema = type({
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
})
  .describe(
    'The TransportMicrosoftTeams resource is a collection of transports that carry dispatched alerts to the external Microsoft Teams service.',
  )
  .configure({ ref: 'TransportMicrosoftTeams.jsonld-put' })

export type TransportMicrosoftTeamsJsonldPut = typeof TransportMicrosoftTeamsJsonldPutSchema.infer

export const TransportMobytGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
  )
  .configure({ ref: 'TransportMobyt-get' })

export type TransportMobytGet = typeof TransportMobytGetSchema.infer

export const TransportMobytPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
  )
  .configure({ ref: 'TransportMobyt-post' })

export type TransportMobytPost = typeof TransportMobytPostSchema.infer

export const TransportMobytPutSchema = type({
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
})
  .describe(
    'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
  )
  .configure({ ref: 'TransportMobyt-put' })

export type TransportMobytPut = typeof TransportMobytPutSchema.infer

export const TransportMobytJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
  )
  .configure({ ref: 'TransportMobyt.jsonld-get' })

export type TransportMobytJsonldGet = typeof TransportMobytJsonldGetSchema.infer

export const TransportMobytJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
  )
  .configure({ ref: 'TransportMobyt.jsonld-post' })

export type TransportMobytJsonldPost = typeof TransportMobytJsonldPostSchema.infer

export const TransportMobytJsonldPutSchema = type({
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
})
  .describe(
    'The TransportMobyt resource is a collection of transports that carry dispatched alerts to the external Mobyt service.',
  )
  .configure({ ref: 'TransportMobyt.jsonld-put' })

export type TransportMobytJsonldPut = typeof TransportMobytJsonldPutSchema.infer

export const TransportOctopushGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
  )
  .configure({ ref: 'TransportOctopush-get' })

export type TransportOctopushGet = typeof TransportOctopushGetSchema.infer

export const TransportOctopushPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
  )
  .configure({ ref: 'TransportOctopush-post' })

export type TransportOctopushPost = typeof TransportOctopushPostSchema.infer

export const TransportOctopushPutSchema = type({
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
})
  .describe(
    'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
  )
  .configure({ ref: 'TransportOctopush-put' })

export type TransportOctopushPut = typeof TransportOctopushPutSchema.infer

export const TransportOctopushJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
  )
  .configure({ ref: 'TransportOctopush.jsonld-get' })

export type TransportOctopushJsonldGet = typeof TransportOctopushJsonldGetSchema.infer

export const TransportOctopushJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
  )
  .configure({ ref: 'TransportOctopush.jsonld-post' })

export type TransportOctopushJsonldPost = typeof TransportOctopushJsonldPostSchema.infer

export const TransportOctopushJsonldPutSchema = type({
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
})
  .describe(
    'The TransportOctopush resource is a collection of transports that carry dispatched alerts to the external Octopush service.',
  )
  .configure({ ref: 'TransportOctopush.jsonld-put' })

export type TransportOctopushJsonldPut = typeof TransportOctopushJsonldPutSchema.infer

export const TransportOneSignalGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
  )
  .configure({ ref: 'TransportOneSignal-get' })

export type TransportOneSignalGet = typeof TransportOneSignalGetSchema.infer

export const TransportOneSignalPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
  )
  .configure({ ref: 'TransportOneSignal-post' })

export type TransportOneSignalPost = typeof TransportOneSignalPostSchema.infer

export const TransportOneSignalPutSchema = type({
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
})
  .describe(
    'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
  )
  .configure({ ref: 'TransportOneSignal-put' })

export type TransportOneSignalPut = typeof TransportOneSignalPutSchema.infer

export const TransportOneSignalJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
  )
  .configure({ ref: 'TransportOneSignal.jsonld-get' })

export type TransportOneSignalJsonldGet = typeof TransportOneSignalJsonldGetSchema.infer

export const TransportOneSignalJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
  )
  .configure({ ref: 'TransportOneSignal.jsonld-post' })

export type TransportOneSignalJsonldPost = typeof TransportOneSignalJsonldPostSchema.infer

export const TransportOneSignalJsonldPutSchema = type({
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
})
  .describe(
    'The TransportOneSignal resource is a collection of transports that carry dispatched alerts to the external One Signal service.',
  )
  .configure({ ref: 'TransportOneSignal.jsonld-put' })

export type TransportOneSignalJsonldPut = typeof TransportOneSignalJsonldPutSchema.infer

export const TransportOpsgenieGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
  )
  .configure({ ref: 'TransportOpsgenie-get' })

export type TransportOpsgenieGet = typeof TransportOpsgenieGetSchema.infer

export const TransportOpsgeniePostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
  )
  .configure({ ref: 'TransportOpsgenie-post' })

export type TransportOpsgeniePost = typeof TransportOpsgeniePostSchema.infer

export const TransportOpsgeniePutSchema = type({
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
})
  .describe(
    'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
  )
  .configure({ ref: 'TransportOpsgenie-put' })

export type TransportOpsgeniePut = typeof TransportOpsgeniePutSchema.infer

export const TransportOpsgenieJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
  )
  .configure({ ref: 'TransportOpsgenie.jsonld-get' })

export type TransportOpsgenieJsonldGet = typeof TransportOpsgenieJsonldGetSchema.infer

export const TransportOpsgenieJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
  )
  .configure({ ref: 'TransportOpsgenie.jsonld-post' })

export type TransportOpsgenieJsonldPost = typeof TransportOpsgenieJsonldPostSchema.infer

export const TransportOpsgenieJsonldPutSchema = type({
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
})
  .describe(
    'The TransportOpsgenie resource is a collection of transports that carry dispatched alerts to the external Opsgenie service.',
  )
  .configure({ ref: 'TransportOpsgenie.jsonld-put' })

export type TransportOpsgenieJsonldPut = typeof TransportOpsgenieJsonldPutSchema.infer

export const TransportOrangeSmsGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
    .describe('The app client secret for the Orange SMS service. Stored in encrypted format.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
  )
  .configure({ ref: 'TransportOrangeSms-get' })

export type TransportOrangeSmsGet = typeof TransportOrangeSmsGetSchema.infer

export const TransportOrangeSmsPostSchema = type({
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
    .describe('The app client secret for the Orange SMS service. Stored in encrypted format.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
  )
  .configure({ ref: 'TransportOrangeSms-post' })

export type TransportOrangeSmsPost = typeof TransportOrangeSmsPostSchema.infer

export const TransportOrangeSmsPutSchema = type({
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
    .describe('The app client secret for the Orange SMS service. Stored in encrypted format.'),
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
})
  .describe(
    'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
  )
  .configure({ ref: 'TransportOrangeSms-put' })

export type TransportOrangeSmsPut = typeof TransportOrangeSmsPutSchema.infer

export const TransportOrangeSmsJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
    .describe('The app client secret for the Orange SMS service. Stored in encrypted format.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
  )
  .configure({ ref: 'TransportOrangeSms.jsonld-get' })

export type TransportOrangeSmsJsonldGet = typeof TransportOrangeSmsJsonldGetSchema.infer

export const TransportOrangeSmsJsonldPostSchema = type({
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
    .describe('The app client secret for the Orange SMS service. Stored in encrypted format.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
  )
  .configure({ ref: 'TransportOrangeSms.jsonld-post' })

export type TransportOrangeSmsJsonldPost = typeof TransportOrangeSmsJsonldPostSchema.infer

export const TransportOrangeSmsJsonldPutSchema = type({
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
    .describe('The app client secret for the Orange SMS service. Stored in encrypted format.'),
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
})
  .describe(
    'The TransportOrangeSms resource is a collection of transports that carry dispatched alerts to the external Orange SMS service.',
  )
  .configure({ ref: 'TransportOrangeSms.jsonld-put' })

export type TransportOrangeSmsJsonldPut = typeof TransportOrangeSmsJsonldPutSchema.infer

export const TransportOvhCloudGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
  )
  .configure({ ref: 'TransportOvhCloud-get' })

export type TransportOvhCloudGet = typeof TransportOvhCloudGetSchema.infer

export const TransportOvhCloudPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
  )
  .configure({ ref: 'TransportOvhCloud-post' })

export type TransportOvhCloudPost = typeof TransportOvhCloudPostSchema.infer

export const TransportOvhCloudPutSchema = type({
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
})
  .describe(
    'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
  )
  .configure({ ref: 'TransportOvhCloud-put' })

export type TransportOvhCloudPut = typeof TransportOvhCloudPutSchema.infer

export const TransportOvhCloudJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
  )
  .configure({ ref: 'TransportOvhCloud.jsonld-get' })

export type TransportOvhCloudJsonldGet = typeof TransportOvhCloudJsonldGetSchema.infer

export const TransportOvhCloudJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
  )
  .configure({ ref: 'TransportOvhCloud.jsonld-post' })

export type TransportOvhCloudJsonldPost = typeof TransportOvhCloudJsonldPostSchema.infer

export const TransportOvhCloudJsonldPutSchema = type({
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
})
  .describe(
    'The TransportOvhCloud resource is a collection of transports that carry dispatched alerts to the external OVHcloud service.',
  )
  .configure({ ref: 'TransportOvhCloud.jsonld-put' })

export type TransportOvhCloudJsonldPut = typeof TransportOvhCloudJsonldPutSchema.infer

export const TransportPagerDutyGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
  )
  .configure({ ref: 'TransportPagerDuty-get' })

export type TransportPagerDutyGet = typeof TransportPagerDutyGetSchema.infer

export const TransportPagerDutyPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
  )
  .configure({ ref: 'TransportPagerDuty-post' })

export type TransportPagerDutyPost = typeof TransportPagerDutyPostSchema.infer

export const TransportPagerDutyPutSchema = type({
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
})
  .describe(
    'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
  )
  .configure({ ref: 'TransportPagerDuty-put' })

export type TransportPagerDutyPut = typeof TransportPagerDutyPutSchema.infer

export const TransportPagerDutyJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
  )
  .configure({ ref: 'TransportPagerDuty.jsonld-get' })

export type TransportPagerDutyJsonldGet = typeof TransportPagerDutyJsonldGetSchema.infer

export const TransportPagerDutyJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
  )
  .configure({ ref: 'TransportPagerDuty.jsonld-post' })

export type TransportPagerDutyJsonldPost = typeof TransportPagerDutyJsonldPostSchema.infer

export const TransportPagerDutyJsonldPutSchema = type({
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
})
  .describe(
    'The TransportPagerDuty resource is a collection of transports that carry dispatched alerts to the external Pager Duty service.',
  )
  .configure({ ref: 'TransportPagerDuty.jsonld-put' })

export type TransportPagerDutyJsonldPut = typeof TransportPagerDutyJsonldPutSchema.infer

export const TransportPagerTreeGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
  )
  .configure({ ref: 'TransportPagerTree-get' })

export type TransportPagerTreeGet = typeof TransportPagerTreeGetSchema.infer

export const TransportPagerTreePostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
  )
  .configure({ ref: 'TransportPagerTree-post' })

export type TransportPagerTreePost = typeof TransportPagerTreePostSchema.infer

export const TransportPagerTreePutSchema = type({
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
})
  .describe(
    'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
  )
  .configure({ ref: 'TransportPagerTree-put' })

export type TransportPagerTreePut = typeof TransportPagerTreePutSchema.infer

export const TransportPagerTreeJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
  )
  .configure({ ref: 'TransportPagerTree.jsonld-get' })

export type TransportPagerTreeJsonldGet = typeof TransportPagerTreeJsonldGetSchema.infer

export const TransportPagerTreeJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
  )
  .configure({ ref: 'TransportPagerTree.jsonld-post' })

export type TransportPagerTreeJsonldPost = typeof TransportPagerTreeJsonldPostSchema.infer

export const TransportPagerTreeJsonldPutSchema = type({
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
})
  .describe(
    'The TransportPagerTree resource is a collection of transports that carry dispatched alerts to the external Pager Tree service.',
  )
  .configure({ ref: 'TransportPagerTree.jsonld-put' })

export type TransportPagerTreeJsonldPut = typeof TransportPagerTreeJsonldPutSchema.infer

export const TransportPlivoGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
  )
  .configure({ ref: 'TransportPlivo-get' })

export type TransportPlivoGet = typeof TransportPlivoGetSchema.infer

export const TransportPlivoPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
  )
  .configure({ ref: 'TransportPlivo-post' })

export type TransportPlivoPost = typeof TransportPlivoPostSchema.infer

export const TransportPlivoPutSchema = type({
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
})
  .describe(
    'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
  )
  .configure({ ref: 'TransportPlivo-put' })

export type TransportPlivoPut = typeof TransportPlivoPutSchema.infer

export const TransportPlivoJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
  )
  .configure({ ref: 'TransportPlivo.jsonld-get' })

export type TransportPlivoJsonldGet = typeof TransportPlivoJsonldGetSchema.infer

export const TransportPlivoJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
  )
  .configure({ ref: 'TransportPlivo.jsonld-post' })

export type TransportPlivoJsonldPost = typeof TransportPlivoJsonldPostSchema.infer

export const TransportPlivoJsonldPutSchema = type({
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
})
  .describe(
    'The TransportPlivo resource is a collection of transports that carry dispatched alerts to the external Plivo service.',
  )
  .configure({ ref: 'TransportPlivo.jsonld-put' })

export type TransportPlivoJsonldPut = typeof TransportPlivoJsonldPutSchema.infer

export const TransportPushbulletGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
  )
  .configure({ ref: 'TransportPushbullet-get' })

export type TransportPushbulletGet = typeof TransportPushbulletGetSchema.infer

export const TransportPushbulletPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
  )
  .configure({ ref: 'TransportPushbullet-post' })

export type TransportPushbulletPost = typeof TransportPushbulletPostSchema.infer

export const TransportPushbulletPutSchema = type({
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
})
  .describe(
    'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
  )
  .configure({ ref: 'TransportPushbullet-put' })

export type TransportPushbulletPut = typeof TransportPushbulletPutSchema.infer

export const TransportPushbulletJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
  )
  .configure({ ref: 'TransportPushbullet.jsonld-get' })

export type TransportPushbulletJsonldGet = typeof TransportPushbulletJsonldGetSchema.infer

export const TransportPushbulletJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
  )
  .configure({ ref: 'TransportPushbullet.jsonld-post' })

export type TransportPushbulletJsonldPost = typeof TransportPushbulletJsonldPostSchema.infer

export const TransportPushbulletJsonldPutSchema = type({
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
})
  .describe(
    'The TransportPushbullet resource is a collection of transports that carry dispatched alerts to the external Pushbullet service.',
  )
  .configure({ ref: 'TransportPushbullet.jsonld-put' })

export type TransportPushbulletJsonldPut = typeof TransportPushbulletJsonldPutSchema.infer

export const TransportPushoverGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
  )
  .configure({ ref: 'TransportPushover-get' })

export type TransportPushoverGet = typeof TransportPushoverGetSchema.infer

export const TransportPushoverPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
  )
  .configure({ ref: 'TransportPushover-post' })

export type TransportPushoverPost = typeof TransportPushoverPostSchema.infer

export const TransportPushoverPutSchema = type({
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
})
  .describe(
    'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
  )
  .configure({ ref: 'TransportPushover-put' })

export type TransportPushoverPut = typeof TransportPushoverPutSchema.infer

export const TransportPushoverJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
  )
  .configure({ ref: 'TransportPushover.jsonld-get' })

export type TransportPushoverJsonldGet = typeof TransportPushoverJsonldGetSchema.infer

export const TransportPushoverJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
  )
  .configure({ ref: 'TransportPushover.jsonld-post' })

export type TransportPushoverJsonldPost = typeof TransportPushoverJsonldPostSchema.infer

export const TransportPushoverJsonldPutSchema = type({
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
})
  .describe(
    'The TransportPushover resource is a collection of transports that carry dispatched alerts to the external Pushover service.',
  )
  .configure({ ref: 'TransportPushover.jsonld-put' })

export type TransportPushoverJsonldPut = typeof TransportPushoverJsonldPutSchema.infer

export const TransportPushyGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
  )
  .configure({ ref: 'TransportPushy-get' })

export type TransportPushyGet = typeof TransportPushyGetSchema.infer

export const TransportPushyPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
  )
  .configure({ ref: 'TransportPushy-post' })

export type TransportPushyPost = typeof TransportPushyPostSchema.infer

export const TransportPushyPutSchema = type({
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
})
  .describe(
    'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
  )
  .configure({ ref: 'TransportPushy-put' })

export type TransportPushyPut = typeof TransportPushyPutSchema.infer

export const TransportPushyJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
  transportName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('The name of the transport.'),
})
  .describe(
    'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
  )
  .configure({ ref: 'TransportPushy.jsonld-get' })

export type TransportPushyJsonldGet = typeof TransportPushyJsonldGetSchema.infer

export const TransportPushyJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
  )
  .configure({ ref: 'TransportPushy.jsonld-post' })

export type TransportPushyJsonldPost = typeof TransportPushyJsonldPostSchema.infer

export const TransportPushyJsonldPutSchema = type({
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
})
  .describe(
    'The TransportPushy resource is a collection of transports that carry dispatched alerts to the external Pushy service.',
  )
  .configure({ ref: 'TransportPushy.jsonld-put' })

export type TransportPushyJsonldPut = typeof TransportPushyJsonldPutSchema.infer

export const TransportRingCentralGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
  )
  .configure({ ref: 'TransportRingCentral-get' })

export type TransportRingCentralGet = typeof TransportRingCentralGetSchema.infer

export const TransportRingCentralPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
  )
  .configure({ ref: 'TransportRingCentral-post' })

export type TransportRingCentralPost = typeof TransportRingCentralPostSchema.infer

export const TransportRingCentralPutSchema = type({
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
})
  .describe(
    'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
  )
  .configure({ ref: 'TransportRingCentral-put' })

export type TransportRingCentralPut = typeof TransportRingCentralPutSchema.infer

export const TransportRingCentralJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
  )
  .configure({ ref: 'TransportRingCentral.jsonld-get' })

export type TransportRingCentralJsonldGet = typeof TransportRingCentralJsonldGetSchema.infer

export const TransportRingCentralJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
  )
  .configure({ ref: 'TransportRingCentral.jsonld-post' })

export type TransportRingCentralJsonldPost = typeof TransportRingCentralJsonldPostSchema.infer

export const TransportRingCentralJsonldPutSchema = type({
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
})
  .describe(
    'The TransportRingCentral resource is a collection of transports that carry dispatched alerts to the external Ring Central service.',
  )
  .configure({ ref: 'TransportRingCentral.jsonld-put' })

export type TransportRingCentralJsonldPut = typeof TransportRingCentralJsonldPutSchema.infer

export const TransportRocketChatGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
  )
  .configure({ ref: 'TransportRocketChat-get' })

export type TransportRocketChatGet = typeof TransportRocketChatGetSchema.infer

export const TransportRocketChatPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
  )
  .configure({ ref: 'TransportRocketChat-post' })

export type TransportRocketChatPost = typeof TransportRocketChatPostSchema.infer

export const TransportRocketChatPutSchema = type({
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
})
  .describe(
    'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
  )
  .configure({ ref: 'TransportRocketChat-put' })

export type TransportRocketChatPut = typeof TransportRocketChatPutSchema.infer

export const TransportRocketChatJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
  )
  .configure({ ref: 'TransportRocketChat.jsonld-get' })

export type TransportRocketChatJsonldGet = typeof TransportRocketChatJsonldGetSchema.infer

export const TransportRocketChatJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
  )
  .configure({ ref: 'TransportRocketChat.jsonld-post' })

export type TransportRocketChatJsonldPost = typeof TransportRocketChatJsonldPostSchema.infer

export const TransportRocketChatJsonldPutSchema = type({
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
})
  .describe(
    'The TransportRocketChat resource is a collection of transports that carry dispatched alerts to the external Rocket Chat service.',
  )
  .configure({ ref: 'TransportRocketChat.jsonld-put' })

export type TransportRocketChatJsonldPut = typeof TransportRocketChatJsonldPutSchema.infer

export const TransportSendberryGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
  )
  .configure({ ref: 'TransportSendberry-get' })

export type TransportSendberryGet = typeof TransportSendberryGetSchema.infer

export const TransportSendberryPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
  )
  .configure({ ref: 'TransportSendberry-post' })

export type TransportSendberryPost = typeof TransportSendberryPostSchema.infer

export const TransportSendberryPutSchema = type({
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
})
  .describe(
    'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
  )
  .configure({ ref: 'TransportSendberry-put' })

export type TransportSendberryPut = typeof TransportSendberryPutSchema.infer

export const TransportSendberryJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
  )
  .configure({ ref: 'TransportSendberry.jsonld-get' })

export type TransportSendberryJsonldGet = typeof TransportSendberryJsonldGetSchema.infer

export const TransportSendberryJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
  )
  .configure({ ref: 'TransportSendberry.jsonld-post' })

export type TransportSendberryJsonldPost = typeof TransportSendberryJsonldPostSchema.infer

export const TransportSendberryJsonldPutSchema = type({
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
})
  .describe(
    'The TransportSendberry resource is a collection of transports that carry dispatched alerts to the external Sendberry service.',
  )
  .configure({ ref: 'TransportSendberry.jsonld-put' })

export type TransportSendberryJsonldPut = typeof TransportSendberryJsonldPutSchema.infer

export const TransportSendinblueGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
  )
  .configure({ ref: 'TransportSendinblue-get' })

export type TransportSendinblueGet = typeof TransportSendinblueGetSchema.infer

export const TransportSendinbluePostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
  )
  .configure({ ref: 'TransportSendinblue-post' })

export type TransportSendinbluePost = typeof TransportSendinbluePostSchema.infer

export const TransportSendinbluePutSchema = type({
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
})
  .describe(
    'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
  )
  .configure({ ref: 'TransportSendinblue-put' })

export type TransportSendinbluePut = typeof TransportSendinbluePutSchema.infer

export const TransportSendinblueJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
  )
  .configure({ ref: 'TransportSendinblue.jsonld-get' })

export type TransportSendinblueJsonldGet = typeof TransportSendinblueJsonldGetSchema.infer

export const TransportSendinblueJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
  )
  .configure({ ref: 'TransportSendinblue.jsonld-post' })

export type TransportSendinblueJsonldPost = typeof TransportSendinblueJsonldPostSchema.infer

export const TransportSendinblueJsonldPutSchema = type({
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
})
  .describe(
    'The TransportSendinblue resource is a collection of transports that carry dispatched alerts to the external Sendinblue service.',
  )
  .configure({ ref: 'TransportSendinblue.jsonld-put' })

export type TransportSendinblueJsonldPut = typeof TransportSendinblueJsonldPutSchema.infer

export const TransportSimpleTextinGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
  )
  .configure({ ref: 'TransportSimpleTextin-get' })

export type TransportSimpleTextinGet = typeof TransportSimpleTextinGetSchema.infer

export const TransportSimpleTextinPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
  )
  .configure({ ref: 'TransportSimpleTextin-post' })

export type TransportSimpleTextinPost = typeof TransportSimpleTextinPostSchema.infer

export const TransportSimpleTextinPutSchema = type({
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
})
  .describe(
    'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
  )
  .configure({ ref: 'TransportSimpleTextin-put' })

export type TransportSimpleTextinPut = typeof TransportSimpleTextinPutSchema.infer

export const TransportSimpleTextinJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
  )
  .configure({ ref: 'TransportSimpleTextin.jsonld-get' })

export type TransportSimpleTextinJsonldGet = typeof TransportSimpleTextinJsonldGetSchema.infer

export const TransportSimpleTextinJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
  )
  .configure({ ref: 'TransportSimpleTextin.jsonld-post' })

export type TransportSimpleTextinJsonldPost = typeof TransportSimpleTextinJsonldPostSchema.infer

export const TransportSimpleTextinJsonldPutSchema = type({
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
})
  .describe(
    'The TransportSimpleTextin resource is a collection of transports that carry dispatched alerts to the external SimpleTextin service.',
  )
  .configure({ ref: 'TransportSimpleTextin.jsonld-put' })

export type TransportSimpleTextinJsonldPut = typeof TransportSimpleTextinJsonldPutSchema.infer

export const TransportSinchGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
  )
  .configure({ ref: 'TransportSinch-get' })

export type TransportSinchGet = typeof TransportSinchGetSchema.infer

export const TransportSinchPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
  )
  .configure({ ref: 'TransportSinch-post' })

export type TransportSinchPost = typeof TransportSinchPostSchema.infer

export const TransportSinchPutSchema = type({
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
})
  .describe(
    'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
  )
  .configure({ ref: 'TransportSinch-put' })

export type TransportSinchPut = typeof TransportSinchPutSchema.infer

export const TransportSinchJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
  )
  .configure({ ref: 'TransportSinch.jsonld-get' })

export type TransportSinchJsonldGet = typeof TransportSinchJsonldGetSchema.infer

export const TransportSinchJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
  )
  .configure({ ref: 'TransportSinch.jsonld-post' })

export type TransportSinchJsonldPost = typeof TransportSinchJsonldPostSchema.infer

export const TransportSinchJsonldPutSchema = type({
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
})
  .describe(
    'The TransportSinch resource is a collection of transports that carry dispatched alerts to the external Sinch service.',
  )
  .configure({ ref: 'TransportSinch.jsonld-put' })

export type TransportSinchJsonldPut = typeof TransportSinchJsonldPutSchema.infer

export const TransportSlackGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
  )
  .configure({ ref: 'TransportSlack-get' })

export type TransportSlackGet = typeof TransportSlackGetSchema.infer

export const TransportSlackPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
  )
  .configure({ ref: 'TransportSlack-post' })

export type TransportSlackPost = typeof TransportSlackPostSchema.infer

export const TransportSlackPutSchema = type({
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
})
  .describe(
    'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
  )
  .configure({ ref: 'TransportSlack-put' })

export type TransportSlackPut = typeof TransportSlackPutSchema.infer

export const TransportSlackJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
  )
  .configure({ ref: 'TransportSlack.jsonld-get' })

export type TransportSlackJsonldGet = typeof TransportSlackJsonldGetSchema.infer

export const TransportSlackJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
  )
  .configure({ ref: 'TransportSlack.jsonld-post' })

export type TransportSlackJsonldPost = typeof TransportSlackJsonldPostSchema.infer

export const TransportSlackJsonldPutSchema = type({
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
})
  .describe(
    'The TransportSlack resource is a collection of transports that carry dispatched alerts to the external Slack service.',
  )
  .configure({ ref: 'TransportSlack.jsonld-put' })

export type TransportSlackJsonldPut = typeof TransportSlackJsonldPutSchema.infer

export const TransportSms77GetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
  )
  .configure({ ref: 'TransportSms77-get' })

export type TransportSms77Get = typeof TransportSms77GetSchema.infer

export const TransportSms77PostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
  )
  .configure({ ref: 'TransportSms77-post' })

export type TransportSms77Post = typeof TransportSms77PostSchema.infer

export const TransportSms77PutSchema = type({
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
})
  .describe(
    'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
  )
  .configure({ ref: 'TransportSms77-put' })

export type TransportSms77Put = typeof TransportSms77PutSchema.infer

export const TransportSms77JsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
  )
  .configure({ ref: 'TransportSms77.jsonld-get' })

export type TransportSms77JsonldGet = typeof TransportSms77JsonldGetSchema.infer

export const TransportSms77JsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
  )
  .configure({ ref: 'TransportSms77.jsonld-post' })

export type TransportSms77JsonldPost = typeof TransportSms77JsonldPostSchema.infer

export const TransportSms77JsonldPutSchema = type({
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
})
  .describe(
    'The TransportSms77 resource is a collection of transports that carry dispatched alerts to the external sms77 service.',
  )
  .configure({ ref: 'TransportSms77.jsonld-put' })

export type TransportSms77JsonldPut = typeof TransportSms77JsonldPutSchema.infer

export const TransportSmsBiurasGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
  )
  .configure({ ref: 'TransportSmsBiuras-get' })

export type TransportSmsBiurasGet = typeof TransportSmsBiurasGetSchema.infer

export const TransportSmsBiurasPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
  )
  .configure({ ref: 'TransportSmsBiuras-post' })

export type TransportSmsBiurasPost = typeof TransportSmsBiurasPostSchema.infer

export const TransportSmsBiurasPutSchema = type({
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
})
  .describe(
    'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
  )
  .configure({ ref: 'TransportSmsBiuras-put' })

export type TransportSmsBiurasPut = typeof TransportSmsBiurasPutSchema.infer

export const TransportSmsBiurasJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
  )
  .configure({ ref: 'TransportSmsBiuras.jsonld-get' })

export type TransportSmsBiurasJsonldGet = typeof TransportSmsBiurasJsonldGetSchema.infer

export const TransportSmsBiurasJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
  )
  .configure({ ref: 'TransportSmsBiuras.jsonld-post' })

export type TransportSmsBiurasJsonldPost = typeof TransportSmsBiurasJsonldPostSchema.infer

export const TransportSmsBiurasJsonldPutSchema = type({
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
})
  .describe(
    'The TransportSmsBiuras resource is a collection of transports that carry dispatched alerts to the external SMSBIURAS service.',
  )
  .configure({ ref: 'TransportSmsBiuras.jsonld-put' })

export type TransportSmsBiurasJsonldPut = typeof TransportSmsBiurasJsonldPutSchema.infer

export const TransportSmsFactorGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
  )
  .configure({ ref: 'TransportSmsFactor-get' })

export type TransportSmsFactorGet = typeof TransportSmsFactorGetSchema.infer

export const TransportSmsFactorPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
  )
  .configure({ ref: 'TransportSmsFactor-post' })

export type TransportSmsFactorPost = typeof TransportSmsFactorPostSchema.infer

export const TransportSmsFactorPutSchema = type({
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
})
  .describe(
    'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
  )
  .configure({ ref: 'TransportSmsFactor-put' })

export type TransportSmsFactorPut = typeof TransportSmsFactorPutSchema.infer

export const TransportSmsFactorJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
  )
  .configure({ ref: 'TransportSmsFactor.jsonld-get' })

export type TransportSmsFactorJsonldGet = typeof TransportSmsFactorJsonldGetSchema.infer

export const TransportSmsFactorJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
  )
  .configure({ ref: 'TransportSmsFactor.jsonld-post' })

export type TransportSmsFactorJsonldPost = typeof TransportSmsFactorJsonldPostSchema.infer

export const TransportSmsFactorJsonldPutSchema = type({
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
})
  .describe(
    'The TransportSmsFactor resource is a collection of transports that carry dispatched alerts to the external SMSFactor service.',
  )
  .configure({ ref: 'TransportSmsFactor.jsonld-put' })

export type TransportSmsFactorJsonldPut = typeof TransportSmsFactorJsonldPutSchema.infer

export const TransportSmsapiGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
  )
  .configure({ ref: 'TransportSmsapi-get' })

export type TransportSmsapiGet = typeof TransportSmsapiGetSchema.infer

export const TransportSmsapiPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
  )
  .configure({ ref: 'TransportSmsapi-post' })

export type TransportSmsapiPost = typeof TransportSmsapiPostSchema.infer

export const TransportSmsapiPutSchema = type({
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
})
  .describe(
    'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
  )
  .configure({ ref: 'TransportSmsapi-put' })

export type TransportSmsapiPut = typeof TransportSmsapiPutSchema.infer

export const TransportSmsapiJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
  )
  .configure({ ref: 'TransportSmsapi.jsonld-get' })

export type TransportSmsapiJsonldGet = typeof TransportSmsapiJsonldGetSchema.infer

export const TransportSmsapiJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
  )
  .configure({ ref: 'TransportSmsapi.jsonld-post' })

export type TransportSmsapiJsonldPost = typeof TransportSmsapiJsonldPostSchema.infer

export const TransportSmsapiJsonldPutSchema = type({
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
})
  .describe(
    'The TransportSmsapi resource is a collection of transports that carry dispatched alerts to the external SMS API service.',
  )
  .configure({ ref: 'TransportSmsapi.jsonld-put' })

export type TransportSmsapiJsonldPut = typeof TransportSmsapiJsonldPutSchema.infer

export const TransportSmscGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
  )
  .configure({ ref: 'TransportSmsc-get' })

export type TransportSmscGet = typeof TransportSmscGetSchema.infer

export const TransportSmscPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
  )
  .configure({ ref: 'TransportSmsc-post' })

export type TransportSmscPost = typeof TransportSmscPostSchema.infer

export const TransportSmscPutSchema = type({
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
})
  .describe(
    'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
  )
  .configure({ ref: 'TransportSmsc-put' })

export type TransportSmscPut = typeof TransportSmscPutSchema.infer

export const TransportSmscJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
  )
  .configure({ ref: 'TransportSmsc.jsonld-get' })

export type TransportSmscJsonldGet = typeof TransportSmscJsonldGetSchema.infer

export const TransportSmscJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
  )
  .configure({ ref: 'TransportSmsc.jsonld-post' })

export type TransportSmscJsonldPost = typeof TransportSmscJsonldPostSchema.infer

export const TransportSmscJsonldPutSchema = type({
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
})
  .describe(
    'The TransportSmsc resource is a collection of transports that carry dispatched alerts to the external Smsc service.',
  )
  .configure({ ref: 'TransportSmsc.jsonld-put' })

export type TransportSmscJsonldPut = typeof TransportSmscJsonldPutSchema.infer

export const TransportSmsmodeGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
  )
  .configure({ ref: 'TransportSmsmode-get' })

export type TransportSmsmodeGet = typeof TransportSmsmodeGetSchema.infer

export const TransportSmsmodePostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
  )
  .configure({ ref: 'TransportSmsmode-post' })

export type TransportSmsmodePost = typeof TransportSmsmodePostSchema.infer

export const TransportSmsmodePutSchema = type({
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
})
  .describe(
    'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
  )
  .configure({ ref: 'TransportSmsmode-put' })

export type TransportSmsmodePut = typeof TransportSmsmodePutSchema.infer

export const TransportSmsmodeJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
  )
  .configure({ ref: 'TransportSmsmode.jsonld-get' })

export type TransportSmsmodeJsonldGet = typeof TransportSmsmodeJsonldGetSchema.infer

export const TransportSmsmodeJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
  )
  .configure({ ref: 'TransportSmsmode.jsonld-post' })

export type TransportSmsmodeJsonldPost = typeof TransportSmsmodeJsonldPostSchema.infer

export const TransportSmsmodeJsonldPutSchema = type({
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
})
  .describe(
    'The TransportSmsmode resource is a collection of transports that carry dispatched alerts to the external Smsmode service.',
  )
  .configure({ ref: 'TransportSmsmode.jsonld-put' })

export type TransportSmsmodeJsonldPut = typeof TransportSmsmodeJsonldPutSchema.infer

export const TransportSpotHitGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
  )
  .configure({ ref: 'TransportSpotHit-get' })

export type TransportSpotHitGet = typeof TransportSpotHitGetSchema.infer

export const TransportSpotHitPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
  )
  .configure({ ref: 'TransportSpotHit-post' })

export type TransportSpotHitPost = typeof TransportSpotHitPostSchema.infer

export const TransportSpotHitPutSchema = type({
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
})
  .describe(
    'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
  )
  .configure({ ref: 'TransportSpotHit-put' })

export type TransportSpotHitPut = typeof TransportSpotHitPutSchema.infer

export const TransportSpotHitJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
  )
  .configure({ ref: 'TransportSpotHit.jsonld-get' })

export type TransportSpotHitJsonldGet = typeof TransportSpotHitJsonldGetSchema.infer

export const TransportSpotHitJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
  )
  .configure({ ref: 'TransportSpotHit.jsonld-post' })

export type TransportSpotHitJsonldPost = typeof TransportSpotHitJsonldPostSchema.infer

export const TransportSpotHitJsonldPutSchema = type({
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
})
  .describe(
    'The TransportSpotHit resource is a collection of transports that carry dispatched alerts to the external Spot-Hit service.',
  )
  .configure({ ref: 'TransportSpotHit.jsonld-put' })

export type TransportSpotHitJsonldPut = typeof TransportSpotHitJsonldPutSchema.infer

export const TransportTelegramGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
  )
  .configure({ ref: 'TransportTelegram-get' })

export type TransportTelegramGet = typeof TransportTelegramGetSchema.infer

export const TransportTelegramPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
  )
  .configure({ ref: 'TransportTelegram-post' })

export type TransportTelegramPost = typeof TransportTelegramPostSchema.infer

export const TransportTelegramPutSchema = type({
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
})
  .describe(
    'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
  )
  .configure({ ref: 'TransportTelegram-put' })

export type TransportTelegramPut = typeof TransportTelegramPutSchema.infer

export const TransportTelegramJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
  )
  .configure({ ref: 'TransportTelegram.jsonld-get' })

export type TransportTelegramJsonldGet = typeof TransportTelegramJsonldGetSchema.infer

export const TransportTelegramJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
  )
  .configure({ ref: 'TransportTelegram.jsonld-post' })

export type TransportTelegramJsonldPost = typeof TransportTelegramJsonldPostSchema.infer

export const TransportTelegramJsonldPutSchema = type({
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
})
  .describe(
    'The TransportTelegram resource is a collection of transports that carry dispatched alerts to the external Telegram service.',
  )
  .configure({ ref: 'TransportTelegram.jsonld-put' })

export type TransportTelegramJsonldPut = typeof TransportTelegramJsonldPutSchema.infer

export const TransportTelnyxGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
  )
  .configure({ ref: 'TransportTelnyx-get' })

export type TransportTelnyxGet = typeof TransportTelnyxGetSchema.infer

export const TransportTelnyxPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
  )
  .configure({ ref: 'TransportTelnyx-post' })

export type TransportTelnyxPost = typeof TransportTelnyxPostSchema.infer

export const TransportTelnyxPutSchema = type({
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
})
  .describe(
    'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
  )
  .configure({ ref: 'TransportTelnyx-put' })

export type TransportTelnyxPut = typeof TransportTelnyxPutSchema.infer

export const TransportTelnyxJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
  )
  .configure({ ref: 'TransportTelnyx.jsonld-get' })

export type TransportTelnyxJsonldGet = typeof TransportTelnyxJsonldGetSchema.infer

export const TransportTelnyxJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
  )
  .configure({ ref: 'TransportTelnyx.jsonld-post' })

export type TransportTelnyxJsonldPost = typeof TransportTelnyxJsonldPostSchema.infer

export const TransportTelnyxJsonldPutSchema = type({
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
})
  .describe(
    'The TransportTelnyx resource is a collection of transports that carry dispatched alerts to the external Telnyx service.',
  )
  .configure({ ref: 'TransportTelnyx.jsonld-put' })

export type TransportTelnyxJsonldPut = typeof TransportTelnyxJsonldPutSchema.infer

export const TransportTermiiGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
  )
  .configure({ ref: 'TransportTermii-get' })

export type TransportTermiiGet = typeof TransportTermiiGetSchema.infer

export const TransportTermiiPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
  )
  .configure({ ref: 'TransportTermii-post' })

export type TransportTermiiPost = typeof TransportTermiiPostSchema.infer

export const TransportTermiiPutSchema = type({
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
})
  .describe(
    'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
  )
  .configure({ ref: 'TransportTermii-put' })

export type TransportTermiiPut = typeof TransportTermiiPutSchema.infer

export const TransportTermiiJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
  )
  .configure({ ref: 'TransportTermii.jsonld-get' })

export type TransportTermiiJsonldGet = typeof TransportTermiiJsonldGetSchema.infer

export const TransportTermiiJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
  )
  .configure({ ref: 'TransportTermii.jsonld-post' })

export type TransportTermiiJsonldPost = typeof TransportTermiiJsonldPostSchema.infer

export const TransportTermiiJsonldPutSchema = type({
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
})
  .describe(
    'The TransportTermii resource is a collection of transports that carry dispatched alerts to the external Termii service.',
  )
  .configure({ ref: 'TransportTermii.jsonld-put' })

export type TransportTermiiJsonldPut = typeof TransportTermiiJsonldPutSchema.infer

export const TransportTrelloGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
  )
  .configure({ ref: 'TransportTrello-get' })

export type TransportTrelloGet = typeof TransportTrelloGetSchema.infer

export const TransportTrelloPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
  )
  .configure({ ref: 'TransportTrello-post' })

export type TransportTrelloPost = typeof TransportTrelloPostSchema.infer

export const TransportTrelloPutSchema = type({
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
})
  .describe(
    'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
  )
  .configure({ ref: 'TransportTrello-put' })

export type TransportTrelloPut = typeof TransportTrelloPutSchema.infer

export const TransportTrelloJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
  )
  .configure({ ref: 'TransportTrello.jsonld-get' })

export type TransportTrelloJsonldGet = typeof TransportTrelloJsonldGetSchema.infer

export const TransportTrelloJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
  )
  .configure({ ref: 'TransportTrello.jsonld-post' })

export type TransportTrelloJsonldPost = typeof TransportTrelloJsonldPostSchema.infer

export const TransportTrelloJsonldPutSchema = type({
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
})
  .describe(
    'The TransportTrello resource is a collection of transports that carry dispatched alerts to the external Trello service.',
  )
  .configure({ ref: 'TransportTrello.jsonld-put' })

export type TransportTrelloJsonldPut = typeof TransportTrelloJsonldPutSchema.infer

export const TransportTurboSmsGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
  )
  .configure({ ref: 'TransportTurboSms-get' })

export type TransportTurboSmsGet = typeof TransportTurboSmsGetSchema.infer

export const TransportTurboSmsPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
  )
  .configure({ ref: 'TransportTurboSms-post' })

export type TransportTurboSmsPost = typeof TransportTurboSmsPostSchema.infer

export const TransportTurboSmsPutSchema = type({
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
})
  .describe(
    'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
  )
  .configure({ ref: 'TransportTurboSms-put' })

export type TransportTurboSmsPut = typeof TransportTurboSmsPutSchema.infer

export const TransportTurboSmsJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
  )
  .configure({ ref: 'TransportTurboSms.jsonld-get' })

export type TransportTurboSmsJsonldGet = typeof TransportTurboSmsJsonldGetSchema.infer

export const TransportTurboSmsJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
  )
  .configure({ ref: 'TransportTurboSms.jsonld-post' })

export type TransportTurboSmsJsonldPost = typeof TransportTurboSmsJsonldPostSchema.infer

export const TransportTurboSmsJsonldPutSchema = type({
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
})
  .describe(
    'The TransportTurboSms resource is a collection of transports that carry dispatched alerts to the external TurboSms service.',
  )
  .configure({ ref: 'TransportTurboSms.jsonld-put' })

export type TransportTurboSmsJsonldPut = typeof TransportTurboSmsJsonldPutSchema.infer

export const TransportTwilioGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
  )
  .configure({ ref: 'TransportTwilio-get' })

export type TransportTwilioGet = typeof TransportTwilioGetSchema.infer

export const TransportTwilioPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
  )
  .configure({ ref: 'TransportTwilio-post' })

export type TransportTwilioPost = typeof TransportTwilioPostSchema.infer

export const TransportTwilioPutSchema = type({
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
})
  .describe(
    'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
  )
  .configure({ ref: 'TransportTwilio-put' })

export type TransportTwilioPut = typeof TransportTwilioPutSchema.infer

export const TransportTwilioJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
  )
  .configure({ ref: 'TransportTwilio.jsonld-get' })

export type TransportTwilioJsonldGet = typeof TransportTwilioJsonldGetSchema.infer

export const TransportTwilioJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
  )
  .configure({ ref: 'TransportTwilio.jsonld-post' })

export type TransportTwilioJsonldPost = typeof TransportTwilioJsonldPostSchema.infer

export const TransportTwilioJsonldPutSchema = type({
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
})
  .describe(
    'The TransportTwilio resource is a collection of transports that carry dispatched alerts to the external Twilio service.',
  )
  .configure({ ref: 'TransportTwilio.jsonld-put' })

export type TransportTwilioJsonldPut = typeof TransportTwilioJsonldPutSchema.infer

export const TransportTwitterGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
  )
  .configure({ ref: 'TransportTwitter-get' })

export type TransportTwitterGet = typeof TransportTwitterGetSchema.infer

export const TransportTwitterPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
  )
  .configure({ ref: 'TransportTwitter-post' })

export type TransportTwitterPost = typeof TransportTwitterPostSchema.infer

export const TransportTwitterPutSchema = type({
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
})
  .describe(
    'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
  )
  .configure({ ref: 'TransportTwitter-put' })

export type TransportTwitterPut = typeof TransportTwitterPutSchema.infer

export const TransportTwitterJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
  )
  .configure({ ref: 'TransportTwitter.jsonld-get' })

export type TransportTwitterJsonldGet = typeof TransportTwitterJsonldGetSchema.infer

export const TransportTwitterJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
  )
  .configure({ ref: 'TransportTwitter.jsonld-post' })

export type TransportTwitterJsonldPost = typeof TransportTwitterJsonldPostSchema.infer

export const TransportTwitterJsonldPutSchema = type({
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
})
  .describe(
    'The TransportTwitter resource is a collection of transports that carry dispatched alerts to the external Twitter service.',
  )
  .configure({ ref: 'TransportTwitter.jsonld-put' })

export type TransportTwitterJsonldPut = typeof TransportTwitterJsonldPutSchema.infer

export const TransportVonageGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
  )
  .configure({ ref: 'TransportVonage-get' })

export type TransportVonageGet = typeof TransportVonageGetSchema.infer

export const TransportVonagePostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
  )
  .configure({ ref: 'TransportVonage-post' })

export type TransportVonagePost = typeof TransportVonagePostSchema.infer

export const TransportVonagePutSchema = type({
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
})
  .describe(
    'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
  )
  .configure({ ref: 'TransportVonage-put' })

export type TransportVonagePut = typeof TransportVonagePutSchema.infer

export const TransportVonageJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
  )
  .configure({ ref: 'TransportVonage.jsonld-get' })

export type TransportVonageJsonldGet = typeof TransportVonageJsonldGetSchema.infer

export const TransportVonageJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
  )
  .configure({ ref: 'TransportVonage.jsonld-post' })

export type TransportVonageJsonldPost = typeof TransportVonageJsonldPostSchema.infer

export const TransportVonageJsonldPutSchema = type({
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
})
  .describe(
    'The TransportVonage resource is a collection of transports that carry dispatched alerts to the external Vonage service.',
  )
  .configure({ ref: 'TransportVonage.jsonld-put' })

export type TransportVonageJsonldPut = typeof TransportVonageJsonldPutSchema.infer

export const TransportWebhookGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  httpMethodCode: type('string').describe('The HTTP request method that must be used.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'mustBeEncryptedValue?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  )
    .or('null')
    .describe(
      'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
    ),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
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
})
  .describe(
    'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
  )
  .configure({ ref: 'TransportWebhook-get' })

export type TransportWebhookGet = typeof TransportWebhookGetSchema.infer

export const TransportWebhookPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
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
})
  .describe(
    'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
  )
  .configure({ ref: 'TransportWebhook-post' })

export type TransportWebhookPost = typeof TransportWebhookPostSchema.infer

export const TransportWebhookPutSchema = type({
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
})
  .describe(
    'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
  )
  .configure({ ref: 'TransportWebhook-put' })

export type TransportWebhookPut = typeof TransportWebhookPutSchema.infer

export const TransportWebhookJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  httpMethodCode: type('string').describe('The HTTP request method that must be used.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'mustBeEncryptedValue?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  )
    .or('null')
    .describe(
      'An optional and arbitrary secret value that must be stored in encrypted format, such as an access token. In the webhookUrl and/or webhookHeaders fields, use the special ENCRYPTED_VALUE placeholder (must be uppercase), which we will replace with the decrypted secret value when using the transport.',
    ),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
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
})
  .describe(
    'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
  )
  .configure({ ref: 'TransportWebhook.jsonld-get' })

export type TransportWebhookJsonldGet = typeof TransportWebhookJsonldGetSchema.infer

export const TransportWebhookJsonldPostSchema = type({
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
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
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
})
  .describe(
    'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
  )
  .configure({ ref: 'TransportWebhook.jsonld-post' })

export type TransportWebhookJsonldPost = typeof TransportWebhookJsonldPostSchema.infer

export const TransportWebhookJsonldPutSchema = type({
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
})
  .describe(
    'The TransportWebhook resource is a collection of transports that carry dispatched alerts to any external webhook destination.',
  )
  .configure({ ref: 'TransportWebhook.jsonld-put' })

export type TransportWebhookJsonldPut = typeof TransportWebhookJsonldPutSchema.infer

export const TransportYunpianGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
  )
  .configure({ ref: 'TransportYunpian-get' })

export type TransportYunpianGet = typeof TransportYunpianGetSchema.infer

export const TransportYunpianPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
  )
  .configure({ ref: 'TransportYunpian-post' })

export type TransportYunpianPost = typeof TransportYunpianPostSchema.infer

export const TransportYunpianPutSchema = type({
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
})
  .describe(
    'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
  )
  .configure({ ref: 'TransportYunpian-put' })

export type TransportYunpianPut = typeof TransportYunpianPutSchema.infer

export const TransportYunpianJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
  )
  .configure({ ref: 'TransportYunpian.jsonld-get' })

export type TransportYunpianJsonldGet = typeof TransportYunpianJsonldGetSchema.infer

export const TransportYunpianJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
  )
  .configure({ ref: 'TransportYunpian.jsonld-post' })

export type TransportYunpianJsonldPost = typeof TransportYunpianJsonldPostSchema.infer

export const TransportYunpianJsonldPutSchema = type({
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
})
  .describe(
    'The TransportYunpian resource is a collection of transports that carry dispatched alerts to the external Yunpian service.',
  )
  .configure({ ref: 'TransportYunpian.jsonld-put' })

export type TransportYunpianJsonldPut = typeof TransportYunpianJsonldPutSchema.infer

export const TransportZendeskGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
  )
  .configure({ ref: 'TransportZendesk-get' })

export type TransportZendeskGet = typeof TransportZendeskGetSchema.infer

export const TransportZendeskPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
  )
  .configure({ ref: 'TransportZendesk-post' })

export type TransportZendeskPost = typeof TransportZendeskPostSchema.infer

export const TransportZendeskPutSchema = type({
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
})
  .describe(
    'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
  )
  .configure({ ref: 'TransportZendesk-put' })

export type TransportZendeskPut = typeof TransportZendeskPutSchema.infer

export const TransportZendeskJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
  )
  .configure({ ref: 'TransportZendesk.jsonld-get' })

export type TransportZendeskJsonldGet = typeof TransportZendeskJsonldGetSchema.infer

export const TransportZendeskJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
  )
  .configure({ ref: 'TransportZendesk.jsonld-post' })

export type TransportZendeskJsonldPost = typeof TransportZendeskJsonldPostSchema.infer

export const TransportZendeskJsonldPutSchema = type({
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
})
  .describe(
    'The TransportZendesk resource is a collection of transports that carry dispatched alerts to the external Zendesk service.',
  )
  .configure({ ref: 'TransportZendesk.jsonld-put' })

export type TransportZendeskJsonldPut = typeof TransportZendeskJsonldPutSchema.infer

export const TransportZulipGetSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
  )
  .configure({ ref: 'TransportZulip-get' })

export type TransportZulipGet = typeof TransportZulipGetSchema.infer

export const TransportZulipPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
  )
  .configure({ ref: 'TransportZulip-post' })

export type TransportZulipPost = typeof TransportZulipPostSchema.infer

export const TransportZulipPutSchema = type({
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
})
  .describe(
    'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
  )
  .configure({ ref: 'TransportZulip-put' })

export type TransportZulipPut = typeof TransportZulipPutSchema.infer

export const TransportZulipJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the resource instance was created. This date-time is in the UTC timezone.'),
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
  'resourceOwner?': type('string | null').describe(
    'The name of the person who owns this resource.',
  ),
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
})
  .describe(
    'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
  )
  .configure({ ref: 'TransportZulip.jsonld-get' })

export type TransportZulipJsonldGet = typeof TransportZulipJsonldGetSchema.infer

export const TransportZulipJsonldPostSchema = type({
  'dataSegmentCode?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('User-provided string on which to segment and filter data. Max 50 characters.'),
  partition: type('string').describe(
    'The partition that contains this resource instance. The resource cannot be moved to another partition.',
  ),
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
})
  .describe(
    'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
  )
  .configure({ ref: 'TransportZulip.jsonld-post' })

export type TransportZulipJsonldPost = typeof TransportZulipJsonldPostSchema.infer

export const TransportZulipJsonldPutSchema = type({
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
})
  .describe(
    'The TransportZulip resource is a collection of transports that carry dispatched alerts to the external Zulip service.',
  )
  .configure({ ref: 'TransportZulip.jsonld-put' })

export type TransportZulipJsonldPut = typeof TransportZulipJsonldPutSchema.infer

export const UserAccountGetSchema = type({
  'accountLevelCode?': type('string').describe('The account level of the user.'),
  'creditsOveragePercentTripSwitch?': type(
    'number.integer >= 1 & number.integer <= 1000 | null',
  ).describe(
    "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
  ),
  'email?': type('string | null').describe('The email address of the user.'),
  'firstName?': type('string').describe('The first name of the user.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'isDelinquent?': type('boolean').describe('Whether the user account has overdue payments.'),
  'lastName?': type('string | null').describe('The last name of the user.'),
  'timezoneCode?': type('string').describe('The timezone of the user.'),
})
  .describe(
    'The UserAccount resource contains basic information regarding the authenticated user account.',
  )
  .configure({ ref: 'UserAccount-get' })

export type UserAccountGet = typeof UserAccountGetSchema.infer

export const UserAccountPutSchema = type({
  'creditsOveragePercentTripSwitch?': type(
    'number.integer >= 1 & number.integer <= 1000 | null',
  ).describe(
    "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
  ),
})
  .describe(
    'The UserAccount resource contains basic information regarding the authenticated user account.',
  )
  .configure({ ref: 'UserAccount-put' })

export type UserAccountPut = typeof UserAccountPutSchema.infer

export const UserAccountJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'accountLevelCode?': type('string').describe('The account level of the user.'),
  'creditsOveragePercentTripSwitch?': type(
    'number.integer >= 1 & number.integer <= 1000 | null',
  ).describe(
    "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
  ),
  'email?': type('string | null').describe('The email address of the user.'),
  'firstName?': type('string').describe('The first name of the user.'),
  'id?': type('string.uuid | null').describe('The unique identifier of the resource instance.'),
  'isDelinquent?': type('boolean').describe('Whether the user account has overdue payments.'),
  'lastName?': type('string | null').describe('The last name of the user.'),
  'timezoneCode?': type('string').describe('The timezone of the user.'),
})
  .describe(
    'The UserAccount resource contains basic information regarding the authenticated user account.',
  )
  .configure({ ref: 'UserAccount.jsonld-get' })

export type UserAccountJsonldGet = typeof UserAccountJsonldGetSchema.infer

export const UserAccountJsonldPutSchema = type({
  'creditsOveragePercentTripSwitch?': type(
    'number.integer >= 1 & number.integer <= 1000 | null',
  ).describe(
    "If the credits consumed in the billing period are this percentage above the account plan's included credits, cease further consumption of credits until the end of the billing period. Any integer between 1 and 1,000. Optional. Leave blank for no limit.",
  ),
})
  .describe(
    'The UserAccount resource contains basic information regarding the authenticated user account.',
  )
  .configure({ ref: 'UserAccount.jsonld-put' })

export type UserAccountJsonldPut = typeof UserAccountJsonldPutSchema.infer

export const UserAccountLevelCodeGetSchema = type({ 'codeName?': 'string', 'id?': 'string' })
  .describe(
    'The UserAccountLevelCode resource is a set of codes that describes the different levels that can be assigned to user accounts.',
  )
  .configure({ ref: 'UserAccountLevelCode-get' })

export type UserAccountLevelCodeGet = typeof UserAccountLevelCodeGetSchema.infer

export const UserAccountLevelCodeJsonldGetSchema = type({
  '@context?': type('string').or(
    type({ '@vocab': 'string', hydra: "'http://www.w3.org/ns/hydra/core#'", '+': 'delete' }),
  ),
  '@id?': 'string',
  '@type?': 'string',
  'codeName?': 'string',
  'id?': 'string',
})
  .describe(
    'The UserAccountLevelCode resource is a set of codes that describes the different levels that can be assigned to user accounts.',
  )
  .configure({ ref: 'UserAccountLevelCode.jsonld-get' })

export type UserAccountLevelCodeJsonldGet = typeof UserAccountLevelCodeJsonldGetSchema.infer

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
